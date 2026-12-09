INK="#201e1f"
D="M307 96 L977 879 L590 906 C480 845 350 795 230 765 C350 815 470 868 565 924 L449 1131 L25 1131 Z M409 281 C560 440 760 690 823 820 C700 690 520 450 409 281 Z"
def mark(x,y,h,fill=INK):
    s=h/1035; return f'<path transform="translate({x-25*s:.1f},{y-96*s:.1f}) scale({s:.4f})" fill="{fill}" fill-rule="evenodd" d="{D}"/>'
def t(x,y,s,size,fam,w=400,sp=0,anchor="start",style="normal",fill=INK):
    return f'<text x="{x}" y="{y}" font-family="{fam}" font-size="{size}" font-weight="{w}" font-style="{style}" letter-spacing="{sp}" text-anchor="{anchor}" fill="{fill}">{s}</text>'
HN="'Helvetica Neue',Helvetica,Arial"
V=[]
# cell 1200x420; baseline centre y=210
def v1(): return mark(230,115,190)+t(470,262,"Fuzzy Dynamics",92,HN,500,-2.5)
def v2(): return mark(300,125,170)+t(520,238,"FUZZY DYNAMICS",44,"'Avenir Next',Avenir",300,15)
def v3(): return mark(250,115,190)+t(485,262,"fuzzy dynamics",92,"Futura",500,-1)
def v4(): return mark(230,115,190)+t(470,262,"Fuzzy Dynamics",92,"Baskerville,Georgia",400,-1)
def v5(): return mark(535,50,170)+t(609,305,"FUZZY",58,HN,700,50,"middle")+t(609,362,"DYNAMICS",58,HN,300,18,"middle")
def v6(): return mark(210,115,190)+t(450,262,"fuzzy",92,"'Avenir Next',Avenir",700,-2)+t(715,262,"dynamics",92,"'Avenir Next',Avenir",300,-2)
def v7(): return mark(260,125,170)+t(485,236,"FUZZY DYNAMICS",50,"'Gill Sans'",400,6)+f'<rect x="487" y="258" width="498" height="3" fill="{INK}"/>'
def v8(): return mark(260,125,170)+t(480,238,"fuzzy dynamics",64,"Menlo,'Andale Mono'",400,-1)
def v9(): return mark(230,115,190)+t(470,262,"Fuzzy Dynamics",96,"Optima",400,-1)
def v10(): return mark(250,105,210)+t(520,205,"FUZZY",100,"'DIN Alternate','Avenir Next'",700,6)+t(520,300,"DYNAMICS",100,"'DIN Alternate','Avenir Next'",700,6)
fs=[v1,v2,v3,v4,v5,v6,v7,v8,v9,v10]
names=["Helvetica Neue, tight","Avenir Next Light, wide caps","Futura, lowercase","Baskerville, serif","Stacked, bold over light","Two weights, Avenir Next","Gill Sans caps + rule","Menlo, technical","Optima, humanist","DIN Alternate, stacked caps"]
H=5*420+40; s=f'<rect x="-100" y="-900" width="2600" height="3500" fill="#e9e3df"/>'
for i,f in enumerate(fs):
    cx,cy=(i%2)*1200,40+(i//2)*420
    s+=f'<g transform="translate({cx},{cy})">{f()}'+t(60,50,f"{i+1:02d}  {names[i]}",21,HN,400,0,"start",fill="#777")+'</g>'
    open(f"typography/{i+1:02d}.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420"><rect width="1200" height="420" fill="#e9e3df"/>{f()}</svg>')
open("sheet.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 {-(2400-H)/2} 2400 2400" width="2400" height="2400">{s}</svg>')
print(H)
