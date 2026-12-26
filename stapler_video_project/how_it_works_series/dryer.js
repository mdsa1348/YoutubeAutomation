import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,cylX,V3,show,flow,fade,mixCol,clampf,pipe,poly,ex,spring} from './kit.js';
// axis x, air goes left to right, cut at z=0
const PI=Math.PI,rx=g=>g.rotateZ(-PI/2);floor(-5.6);
const SH=[[1.55,-3.1],[1.7,-3.1],[1.8,-1],[1.65,1.6],[1.15,3.2],[1.05,4.6],[.95,4.6],[1.03,3.15],[1.52,1.55],[1.67,-1]];mk(rx(rev(SH,'back')),M(0xe9eef1,.05,.4));const front=grp();mk(rx(rev(SH,'front')),red(),front);
{const g=grp();g.position.x=-3.12;for(const r of[.35,.7,1.05,1.4])mk(new T.TorusGeometry(r,.045,8,50).rotateY(PI/2),dark(),g);for(let i=0;i<4;i++){const b=mk(box(-.04,.04,-1.58,1.58,-.05,.05,0),dark(),g);b.rotation.x=i*PI/4}}
const hb=grp();hb.position.set(-1.1,-1.5,0);hb.rotation.z=-.14;mk(ex(poly([[-.75,0],[.75,0],[.6,-3.7],[-.6,-3.7]]),-.6,0,.0),M(0xe9eef1,.05,.4),hb);const hf=grp(hb);mk(ex(poly([[-.75,0],[.75,0],[.6,-3.7],[-.6,-3.7]]),.01,.6,.12),red(),hf);const sw=mk(box(.55,.85,-1.7,-1.0,-.25,.25,.05),M(YEL,.1,.4),hb);
mk(pipe([[-1.6,-5.1,-.3],[-1.75,-5.45,-.6],[-3,-5.5,-1.5],[-6,-5.5,-2.6],[-9,-5.5,-1.5]],.1,70),dark());
for(const[z,c]of[[-.1,0xd8402f],[-.3,0x3d8fd6]])mk(pipe([[-1.55,-5,z],[-1.2,-3.4,z],[-1.0,-1.9,z],[-.9,-1.2,z],[-.75,-.6,z]],.06,50),M(c,.1,.5));mk(pipe([[-1.0,-1.9,-.2],[-.3,-1.45,-.3],[.25,-1.3,-.2],[.45,-1.2,-.1]],.06,40),M(0xd8402f,.1,.5));
const rot=grp();mk(cylX(.4,-2.65,-1.85),dark(),rot);for(let i=0;i<9;i++){const g=grp(rot);g.rotation.x=i*2*PI/9;const b=mk(box(-.3,.3,.35,1.45,-.03,.03,.01),M(BLU,.2,.4),g);b.rotation.y=.7;b.position.x=-2.25}mk(cylX(.09,-1.9,-1.1),steel(),rot);mk(cylX(.7,-1.25,.1),steel(0x7d8b96));mk(cylX(.72,-1.0,-.2),dark());for(const s of[1,-1])mk(box(-.7,-.5,s>0?.65:-1.65,s>0?1.65:-.65,-.25,.0,0),dark());
// heater: cross-shaped holder and glowing wire
const mica=M(0xf2ead8,0,.8);mk(box(.55,2.5,-.85,.85,-.03,.03,0),mica);mk(box(.55,2.5,-.03,.03,-.85,.0,0),mica);mk(cylX(.12,.1,.6),dark());const hg=grp();hg.position.x=.6;hg.rotation.z=-PI/2;const hw=M(0x8d9aa5,.4,.4),hc=mk(spring(.9,.06,9),hw,hg);hc.scale.y=1.8;const pl=new T.PointLight(0xff5a1a,0,9);pl.position.set(1.5,0,1.8);S.add(pl);
// heat-sensing strip
const st=grp();st.position.set(.45,-1.18,.0);mk(box(.32,.58,-1.42,-1.1,-.14,.14,.02),dark());const seg=[];{let p=st;for(let i=0;i<8;i++){const g=grp(p);g.position.x=i?.16:0;mk(box(0,.165,0,.04,-.12,.12,0),M(HOT,.5,.3),g);mk(box(0,.165,-.04,0,-.12,.12,0),steel(0xc3ccd3),g);seg.push(g);p=g}mk(cyl(.07,-.1,0).translate(.1,0,0),M(YEL,.6,.3),p)}mk(cyl(.08,-1.41,-1.27).translate(1.67,0,0),M(YEL,.6,.3));mk(box(1.5,1.85,-1.5,-1.4,-.14,.14,.01),dark());
const air=flow(150,.075),cur=flow(26,.07,0xffe25e),h=n=>{const x=Math.sin(n*127.1+3)*43758.5;return x-Math.floor(x)};
const RR=x=>x<-3?mix(2.2,1.45,E(-6.5,-3,x)):x<1.5?1.45:x<4.6?mix(1.4,.85,E(1.5,3.3,x)):.85+(x-4.6)*.13;
const HE=t=>E(9.8,11.2,t)*(1-E(17.4,18.2,t))+E(20.2,21.2,t)+(1-E(1.8,2.6,t));
show({title:'How a hair dryer works',dur:23,
 cam:[[0,26,9,27,.2,-1.2],[2.6,20,8,26,.2,-1.2],[3.8,5,5,23,.2,-1.2],[6.2,3,5,22.6,.2,-1.2],[7.2,-14,6,15,-1.8,-.2],[9.3,-10,6,14.6,-1.8,-.2],[10.2,8,6,12,1.4,-.1],[12.5,6,6,11.7,1.4,-.1],[13.4,4,5,18.5,2.2,-.2],[15.8,3,5,18.1,2.2,-.2],[16.7,6,4,7,1.2,-.75],[18.9,4,4,6.8,1.2,-.75],[20,16,8,25,.6,-1.2],[23,24,9,26,.6,-1.2]],
 steps:[[2.9,6.1,'A fan and a hot wire make a warm wind'],[6.6,9.4,'A motor spins the fan, which sucks in cool air'],[9.8,12.6,'Electricity makes a thin coiled wire glow hot'],[13,15.9,'Air rushes past the wire and comes out warm'],[16.4,19,'Too hot? A metal strip bends and cuts the heater\'s power'],[19.9,99,'Spin, heat, blow. Done.']],
 labels:[[3.8,6.1,[-2.3,1.1,.2],-250,-190,'Fan'],[4.1,6.1,[-.6,.5,.6],60,-270,'Motor'],[4.4,6.1,[1.6,.8,.4],260,-230,'Hot wire'],[4.7,6.1,[1.1,-1.18,.1],380,190,'Safety strip'],[17.8,18.9,[1.67,-1.2,.1],260,-60,'Gap']],
 arrows:[[7,9.3,[-6.1,0,.5],[-4.2,0,.5],'#3d8fd6'],[13.4,15.8,[5.4,0,.8],[7.4,0,.8]]],
 update(t){rot.rotation.x=-t*16;const o=E(2.7,3.4,t)*(1-E(19.2,20,t));fade(front,1-o);fade(hf,1-o);const k=clampf(HE(t));hw.color.set(mixCol(0x8d9aa5,0xff5a1a,k));hw.emissive.set(0xff4a10);hw.emissiveIntensity=k*.95;pl.intensity=k*o*14;const b=E(16.9,17.6,t)*(1-E(19.4,20.1,t));for(const g of seg)g.rotation.z=b*.055;
  air.set((u,i)=>{const x=-6.5+u*15,a=PI+h(i)*PI,q=mix(.55,.95,h(i+300)),in0=x>-1.4&&x<.2,r=RR(x)*(in0?Math.max(q,.78):q);return V3(x,r*Math.sin(h(i)*2*PI),-Math.abs(r*Math.cos(h(i)*2*PI))*.7+.02)},t*.42,1,u=>mixCol(0x3d8fd6,0xff7a1a,clampf((u-.47)/.16)*k));
  const on=E(10,10.5,t)*(1-E(17.1,17.3,t))*o;cur.set([[-1.5,-5,.08],[-1.2,-3.4,.08],[-1.0,-1.9,.08],[-.3,-1.45,.08],[.45,-1.18,.16],[1.67,-1.18,.16],[1.67,-1.45,.16]],t*.5,on)},
 events:[[.1,'click'],[.1,'whir',22.6],[10,'hum',2.5,130],[13,'air',2.8],[17.1,'click'],[20.1,'click'],[20.2,'air',2.4]]});
