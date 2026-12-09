import random, math
PAL=["#17181c","#1b1c21","#22242a","#2a2d34","#363a43","#3c414b","#4b5059","#5a616d"]
A,N,J,T,L,B,M=(307,96),(977,879),(590,906),(230,765),(25,1131),(449,1131),(565,924)
E=(143,698)
CLIP="M307 96 L977 879 L590 906 C480 845 350 795 230 765 C350 815 470 868 565 924 L449 1131 L25 1131 Z M409 281 C560 440 760 690 823 820 C700 690 520 450 409 281 Z"

def poly(p,s): 
    c=PAL[s]; d=" ".join(f"{x:.0f},{y:.0f}" for x,y in p)
    return f'<polygon points="{d}" fill="{c}" stroke="{c}" stroke-width="1"/>'
def line(p,o=.35):
    return f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x,y in p)}" fill="none" stroke="#dce6f2" stroke-width="2" stroke-opacity="{o}"/>'
def faces(fs): return "".join(poly(p,s)+line(list(p)+[p[0]],.22) for p,s in fs)

def delaunay(pts):
    sup=[(-5000,-5000),(8000,-5000),(500,9000)]
    P=pts+sup;n=len(pts);tris=[(n,n+1,n+2)]
    def inc(t,q):
        (ax,ay),(bx,by),(cx,cy)=[P[i] for i in t]
        d=2*(ax*(by-cy)+bx*(cy-ay)+cx*(ay-by))
        if abs(d)<1e-9: return False
        a,b,c=ax*ax+ay*ay,bx*bx+by*by,cx*cx+cy*cy
        ux=(a*(by-cy)+b*(cy-ay)+c*(ay-by))/d;uy=(a*(cx-bx)+b*(ax-cx)+c*(bx-ax))/d
        return math.dist((ux,uy),q)<math.dist((ux,uy),(ax,ay))
    for i in range(n):
        bad=[t for t in tris if inc(t,P[i])]
        edges={}
        for t in bad:
            for k in range(3):
                e=tuple(sorted((t[k],t[(k+1)%3])));edges[e]=edges.get(e,0)+1
        tris=[t for t in tris if t not in bad]+[(a,b,i) for (a,b),c in edges.items() if c==1]
    return [[P[i] for i in t] for t in tris if max(t)<n]

def lit(p,r,j):
    x=sum(a for a,_ in p)/len(p);y=sum(b for _,b in p)/len(p)
    v=6-(x/1000+y/1100)*3.2+r.uniform(-j,j)
    return max(0,min(7,round(v)))
def mesh(count,seed,gap):
    r=random.Random(seed);pts=[A,N,J,T,L,B,M,E]
    while len(pts)<count:
        q=(r.uniform(25,977),r.uniform(96,1131))
        x,y=q
        inside = x>=25+(1131-y)*.272 and x<=307+(y-96)*.855 and (y<900 or x<449+(1131-y)*.56)
        if inside and all(math.dist(q,p)>gap for p in pts): pts.append(q)
        elif r.random()<.002: gap*=.97
    return faces([(t,lit(t,r,2)) for t in delaunay(pts)])

v={}
# 1 two planes, one ridge
v["01-monolith"]=poly([A,(25,1131),(449,1131)],5)+poly([A,N,J,M,B],1)+line([A,B],.55)
# 2 three cleavage planes
v["02-cleave"]=(poly([A,E,L,B,T],5)+poly([A,N,T],3)+poly([T,N,J,M,B],0)+line([A,T,N],.55)+line([T,B],.35))
# 3 central spine
S,S2=(430,520),(300,860)
v["03-spine"]=faces([([A,E,S],6),([E,S2,S],5),([E,L,S2],4),([L,B,S2],2),([A,S,N],3),([S,J,N],0),([S,S2,J],1),([S2,M,J],2),([S2,B,M],0)])+line([A,S,S2,L],.65)
# 4 rays from the jaw
ring=[A,(520,345),(750,610),N,J,M,B,(240,1131),L,E,(225,397)]
O=(370,700)
v["04-radiant"]=faces([([O,ring[i],ring[(i+1)%len(ring)]],s) for i,s in enumerate([5,2,4,0,3,6,1,4,2,7,5])])
# 5 long shards
base=[(25,1131),(110,1131),(230,1131),(330,1131),(449,1131),(565,924),J,(760,894),N]
v["05-shards"]=faces([([A,base[i],base[i+1]],s) for i,s in enumerate([6,3,5,1,4,2,0,3])])
# 6, 7 meshes
v["06-cluster"]=mesh(24,4,150)
v["07-geode"]=mesh(80,11,75)
# 8 bevelled step cut
o=[L,A,N,J,M,B];i=[(125,1060),(325,260),(860,830),(575,835),(480,925),(405,1060)]
v["08-step-cut"]=(faces([([o[k],o[(k+1)%6],i[(k+1)%6],i[k]],s) for k,s in enumerate([6,3,0,1,2,1])])+poly(i,3)+line(i+[i[0]],.5))

def mark(k,body):
    return (f'<clipPath id="c{k}"><path clip-rule="evenodd" d="{CLIP}"/></clipPath><g clip-path="url(#c{k})" stroke-linejoin="round">{body}</g>'
            '<path d="M25 1134 H977" stroke="#aaa6a4" stroke-width="4"/>')
def svg(vb,w,h,body):
    x,y,W,H=vb
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {W} {H}" width="{w}" height="{h}"><rect x="{x}" y="{y}" width="{W}" height="{H}" fill="#e9e3df"/>{body}</svg>'
sheet=""
for n,(k,b) in enumerate(v.items()):
    open(f"variations/{k}.svg","w").write(svg((0,0,1090,1236),1090,1236,mark(n,b)))
    cx,cy=(n%4)*1100,(n//4)*1350
    sheet+=f'<g transform="translate({cx+45},{cy})">{mark(n,b)}<text x="500" y="1270" text-anchor="middle" font-family="Helvetica" font-size="54" fill="#555">{k[:2]}  {k[3:]}</text></g>'
# square canvas so the thumbnailer does not crop
open("sheet.svg","w").write(svg((0,-850,4400,4400),2400,2400,sheet))
