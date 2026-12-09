INK,CREAM="#201e1f","#e9e3df"
CLIP="M307 96 L977 879 L590 906 C480 845 350 795 230 765 C350 815 470 868 565 924 L449 1131 L25 1131 Z M409 281 C560 440 760 690 823 820 C700 690 520 450 409 281 Z"
n=0
def mark(x,y,h,mono,light=False):
    "mark with top-left of its bounding box at x,y and height h"
    global n; n+=1; s=h/1035
    if mono:
        a,b,r=("#aaaaaa","#f0f0f0","#555555") if light else ("#414141","#1c1c1c","#e6e6e6")
        body=f'<path fill="{b}" d="M0 0H1090V1236H0Z"/><path fill="{a}" d="M307 96L449 1131H25Z"/><path stroke="{r}" stroke-width="3" stroke-opacity=".6" d="M307 96L449 1131"/>'
    else: body=f'<path fill="{CREAM if light else INK}" d="M0 0H1090V1236H0Z"/>'
    return f'<g transform="translate({x-25*s},{y-96*s}) scale({s})"><clipPath id="m{n}"><path clip-rule="evenodd" d="{CLIP}"/></clipPath><g clip-path="url(#m{n})">{body}</g></g>'
def mc(cx,cy,h,mono,light=False): return mark(cx-h*.46,cy-h/2,h,mono,light)
def text(x,y,t,size,fill=INK,anchor="middle",weight=500,sp=0):
    return f'<text x="{x}" y="{y}" font-family="Helvetica Neue" font-size="{size}" font-weight="{weight}" letter-spacing="{sp}" text-anchor="{anchor}" fill="{fill}">{t}</text>'
def rect(x,y,w,h,fill,rx=0,extra=""): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" {extra}/>'
def path(d,fill,extra=""): return f'<path d="{d}" fill="{fill}" {extra}/>'
NAME="Fuzzy Dynamics"; CAPS="FUZZY DYNAMICS"

# each item draws in a 1200 x 560 cell
def lockup(m): return mark(185,180,200,m)+text(430,318,NAME,86,anchor="start")
def card(m):
    return (rect(105,125,480,300,"#000",8,'opacity=".12"')+rect(95,115,480,300,"#f7f4f2",8)+mark(140,215,100,m)+text(262,278,NAME,34,anchor="start")
      +rect(625,145,480,300,INK,8)+mc(865,265,100,m,True)+text(865,385,CAPS,22,CREAM,sp=6))
def icon(m):
    return (rect(190,130,300,300,INK,68)+mc(335,280,180,m,True)+rect(590,130,300,300,"#f7f4f2",68)+mc(735,280,180,m)
      +rect(950,248,64,64,INK,14)+mc(981,280,40,m,True)+text(982,350,"32px",20,"#777"))
def sticker(m):
    return (f'<circle cx="360" cy="285" r="190" fill="#000" opacity=".12"/><circle cx="352" cy="277" r="190" fill="#fff"/>'+mc(352,250,170,m)+text(352,400,CAPS,24,sp=5)
      +rect(620,200,470,150,INK,75)+mark(668,228,92,m,True)+text(785,290,NAME,36,CREAM,"start"))
def tee(m):
    return (path("M470 50 Q600 120 730 50 L900 110 L975 250 L865 305 L825 245 L825 525 L375 525 L375 245 L335 305 L225 250 L300 110 Z",INK)
      +path("M470 50 Q600 120 730 50","none",'stroke="#555" stroke-width="10"')+mc(600,235,125,m,True)+text(600,355,CAPS,28,CREAM,sp=7))
def tote(m):
    return (path("M495 190 C495 0 705 0 705 190","none",'stroke="#bfb4a4" stroke-width="26"')+path("M390 160 H810 L835 530 H365 Z","#d8cfc0")
      +mc(600,305,170,m)+text(600,455,CAPS,28,sp=7))
def mug(m):
    return (path("M780 190 C920 180 920 400 780 390","none",'stroke="#f7f4f2" stroke-width="40"')+path("M390 110 H790 V450 Q790 500 740 500 H440 Q390 500 390 450 Z","#f7f4f2")
      +'<ellipse cx="590" cy="110" rx="200" ry="22" fill="#cfc9c5"/>'+mc(590,265,150,m)+text(590,405,CAPS,26,sp=6))
def cap(m):
    return (path("M340 370 C340 40 860 40 860 370 Z",INK)+path("M340 365 H860 C990 385 1030 440 1010 460 C850 410 520 400 340 405 Z","#2f2c2e")
      +'<circle cx="600" cy="124" r="16" fill="#2f2c2e"/>'+mc(600,245,115,m,True)+text(600,345,CAPS,22,CREAM,sp=5))

def sheet(file,items):
    H=120+560*len(items)
    s=rect(0,-100,2400,2600,"#e9e3df")+text(600,80,"ORIGINAL",34,sp=10)+text(1800,80,"MONOLITH",34,sp=10)+rect(1199,40,2,H-80,"#bbb5b1")
    for i,(label,f) in enumerate(items):
        for c in (0,1):
            s+=f'<g transform="translate({c*1200},{120+i*560})">{f(c==1)}</g>'
        s+=rect(60,120+i*560,2280,1,"#cdc7c3")+text(60,155+i*560,label,22,"#777","start")
    off=(2400-H)/2
    open(file,"w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-off} 2400 2400" width="2400" height="2400">{s}</svg>')
    print(file,H)
sheet("mockups/brand.svg",[("Lockup",lockup),("Business cards",card),("App icon",icon),("Stickers",sticker)])
sheet("mockups/merch.svg",[("T-shirt",tee),("Tote",tote),("Mug",mug),("Cap",cap)])
