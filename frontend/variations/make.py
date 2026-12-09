BG="#e9e3df"
A,N,J,T,L,B,M,E="307 96","977 879","590 906","230 765","25 1131","449 1131","565 924","143 698"
OUT=("M307 96 L977 879 L590 906 C480 845 350 795 230 765 C350 815 470 868 565 924 L449 1131 L25 1131 Z "
     "M409 281 C560 440 760 690 823 820 C700 690 520 450 409 281 Z")
def facets(P):
    return [(A,E,P),(A,N,P),(P,N,J),(P,J,T),(P,T,E),(E,T,L),(T,L,B),(T,B,M),(T,M,J)]
def mix(a,b,t):
    return "#"+"".join(f"{round(int(a[i:i+2],16)*(1-t)+int(b[i:i+2],16)*t):02x}" for i in (1,3,5))
TONE=[.80,.35,0,.15,.55,.32,.08,.60,1]
# name, dark, light, edge, background, vertex, tone shift
V=[("01 Obsidian","#17181c","#5a616d","#dce6f2",BG,"410 692",0),
   ("02 Ice","#4f7d9c","#cfe6f2","#ffffff",BG,"410 692",0),
   ("03 Sapphire","#0d1a3d","#3d64b0","#cfdcff",BG,"430 560",2),
   ("04 Emerald","#0b2a22","#35846a","#d2f5e6",BG,"350 620",4),
   ("05 Amethyst","#231436","#7a5a9e","#eadcff",BG,"470 640",6),
   ("06 Smoky quartz","#2a211c","#8d7666","#fbeee2",BG,"380 520",1),
   ("07 Night","#4a5260","#e4eaf2","#ffffff","#141519","410 692",3),
   ("08 Wire","#1f1d1e","#232122","#e9e3df",BG,"410 692",0)]
def mark(i,v):
    name,d,l,edge,bg,P,s=v
    g=f'<clipPath id="c{i}"><path clip-rule="evenodd" d="{OUT}"/></clipPath><g clip-path="url(#c{i})">'
    for k,(a,b,c) in enumerate(facets(P)):
        col=mix(d,l,TONE[(k+s)%9])
        g+=f'<path fill="{col}" stroke="{col}" stroke-width="1" d="M{a} L{b} L{c} Z"/>'
    op=.9 if i==7 else .45
    for a,b,c in facets(P)[:8]:
        g+=f'<path fill="none" stroke="{edge}" stroke-opacity="{op}" stroke-width="{3 if i==7 else 2}" stroke-linejoin="round" d="M{a} L{b} L{c} Z"/>'
    return g+'</g><path d="M25 1134 H977" stroke="#8f8b8a" stroke-width="4"/>'
def svg(w,h,body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">{body}</svg>'
cells=""
for i,v in enumerate(V):
    slug=v[0].lower().replace(" ","-")
    open(f"variations/{slug}.svg","w").write(svg(1090,1236,f'<rect width="1090" height="1236" fill="{v[4]}"/>'+mark(i,v)))
    x,y=(i%3)*1200,(i//3)*1400
    x,y=(i%4)*1200,(i//4)*1400
    ink="#e9e3df" if i==6 else "#333"
    cells+=(f'<g transform="translate({x} {y+1000})"><rect width="1180" height="1380" fill="{v[4]}"/><g transform="translate(55 20)">{mark(i,v)}</g>'
            f'<text x="590" y="1320" text-anchor="middle" font-family="Helvetica" font-size="64" fill="{ink}">{v[0]}</text></g>')
# square canvas so Quick Look does not crop
open("variations/sheet.svg","w").write(svg(4780,4780,'<rect width="4780" height="4780" fill="#fff"/>'+cells))
