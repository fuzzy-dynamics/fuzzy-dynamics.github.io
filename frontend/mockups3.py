src=open("mockups.py").read()
def sub(a,b):
    global src
    assert a in src,a; src=src.replace(a,b)
# mono: 0 original, 1 monolith, 2 shaded neck
sub("    else: body=f'<path fill=\"{CREAM", '''        if mono==2:
            body+=(f'<linearGradient id="g{n}" gradientUnits="userSpaceOnUse" x1="210" y1="900" x2="520" y2="990"><stop offset="0" stop-color="{a}"/><stop offset="1" stop-color="{b}"/></linearGradient>'
                   f'<path fill="url(#g{n})" d="M143 698L230 765C350 815 470 868 565 924L449 1131H25Z"/>')
    else: body=f'<path fill="{CREAM''')
sub("f(c==1)","f(c)")
sub("for c in (0,1):","for c in (0,1,2):")
sub('text(1800,80,"MONOLITH",34,sp=10)','text(1800,80,"MONOLITH",34,sp=10)+text(3000,80,"SHADED",34,sp=10)+rect(2399,40,2,H-80,"#bbb5b1")')
sub("rect(0,-100,2400,2600","rect(0,-700,3600,3800")
sub("2280,1","3480,1")
sub("off=(2400-H)/2","off=(3600-H)/2")
sub('viewBox="0 {-off} 2400 2400" width="2400" height="2400"','viewBox="0 {-off} 3600 3600" width="3600" height="3600"')
sub('"mockups/brand.svg"','"mockups/brand-3.svg"'); sub('"mockups/merch.svg"','"mockups/merch-3.svg"')
exec(src)
# standalone mark
open("mockups/shaded-mark.svg","w").write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-117 0 1236 1236" width="1236" height="1236">{rect(-117,0,1236,1236,CREAM)}{mark(25,96,1035,2)}{rect(25,1132,952,4,"#aaa6a4")}</svg>')
