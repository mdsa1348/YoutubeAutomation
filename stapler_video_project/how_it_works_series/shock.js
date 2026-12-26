import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,cylZ,ring,ex,poly,spring,setSpring,V3,show,flow,fade,clampf,kf,win} from './kit.js';
// wheel at x=0. The road moves under it. Body height is a real damped spring simulation.
const PI=Math.PI,WR=1.7;S.children;const oil=()=>M(HOT,.05,.3);
const BUMP=[2.0,11.2,15,18.1],SP=5,H=.95;
const road=x=>0;const bump=t=>{let y=0;for(const b of BUMP){const u=(t-b)/.55;if(Math.abs(u)<1)y+=H*Math.cos(u*PI/2)**2}return y};
const slow=t=>t; const sim=[];{let y=0,v=0,y2=0,v2=0;for(let i=0;i<=24*600;i++){const t=i/600,w=bump(t),dw=(bump(t+.001)-bump(t-.001))/.002;v+=(-30*(y-w)-(t>17.7&&t<20.5?.35:6.5)*(v-dw))/600;y+=v/600;sim.push([y,v,w,dw])}}
const at=t=>sim[Math.min(sim.length-1,Math.round(t*600))];
floor(-5.6);const road3=grp();
const wheel=grp();wheel.position.z=-1.5;mk(ring(1.02,WR,-.55,.55,.14),dark(),wheel);mk(ring(0,1.02,-.35,.4,.04),steel(0xc3ccd3),wheel);for(let i=0;i<5;i++)mk(ring(0,.26,.4,.46,.02).translate(.62*Math.cos(i*1.257),.62*Math.sin(i*1.257),0),dark(),wheel);mk(cylZ(.16,.3,2),steel(),wheel);
// lower part: cylinder with oil. upper part: rod, piston, body
const low=grp(),up=grp(),CB=[[.72,.1],[.92,.1],[.92,3.4],[.18,3.4],[.18,3.2],[.72,3.2]];mk(rev(CB,'back'),steel(0xb4bec6),low);mk(rev([[0,-.05],[.92,-.05],[.92,.1],[0,.1]],'back'),steel(0xb4bec6),low);mk(ring(.17,.4,-.25,.25).translate(0,-.35,0),dark(),low);mk(rev([[.93,1],[1.5,1],[1.5,1.14],[.93,1.14]]),dark(),low);
const lf=grp(low);mk(rev(CB,'front'),red(),lf);const oilm=mk(rev([[0,.1],[.71,.1],[.71,3.2],[0,3.2]],'back'),oil(),low);
const pist=grp(up);mk(rev([[0,-.18],[.7,-.18],[.7,.18],[0,.18]]),steel(0xe3e8eb),pist);for(const x of[-.42,.42])mk(cyl(.1,-.2,.2).translate(x,0,.0),oil(),pist),mk(ring(0,.1,.0,.0).translate(0,0,0),dark(),pist);mk(cyl(.16,.1,4.1),steel(0xe3e8eb),pist);
mk(rev([[.16,3.55],[1.5,3.55],[1.5,3.7],[.16,3.7]]),dark(),pist);mk(cyl(.3,3.7,4.1),dark(),pist);mk(box(-4.6,4.6,4.1,4.75,-3,.9,.12),M(BLU,.35,.35),pist);mk(box(-4.6,4.6,4.75,6.1,-3,-2.4,.12),M(BLU,.35,.35),pist);
const sp=mk(spring(1.22,.1,7),M(YEL,.4,.35));const f=flow(10,.085);
// moving bump
const bm=grp();{const s=new T.Shape,W=.55*SP;s.moveTo(-W,0);for(let i=0;i<=40;i++){const u=-1+i/20;s.lineTo(u*W,H*Math.cos(u*PI/2)**2)}s.closePath();for(const b of BUMP){const g=mk(ex(s,-3,2.2),M(0x8d99a5,0,.9),bm);g.position.x=b*SP}}
for(let i=0;i<34;i++){const g=mk(box(0,1.6,0,.03,1.5,1.7,0),M(0xffffff,0,.8),bm);g.position.x=i*4-3}bm.position.y=-5.6;const AX=-5.6+WR,LO=AX+.4;
show({title:'How a shock absorber works',dur:23,
 cam:[[0,18,8,28,0,-1.2],[2.6,14,7,27,0,-1.2],[3.8,8,6,18,0,-1],[6.2,6,6,17.6,0,-1],[7.2,4,5,13.5,0,-1.2],[9.9,2,5,13,0,-1.2],[10.7,6,5,19,0,-1.4],[13.4,5,5,18.6,0,-1.4],[14.2,2,5,8.6,0,-1.7],[17.2,2,5,8.4,0,-1.7],[18,5,6,19,0,-1.2],[20.4,4,6,19,0,-1.2],[23,16,8,27,0,-1.2]],
 steps:[[2.9,6.1,'A spring holds the car up, and an oil tube calms it down'],[6.5,10,'Inside, a piston with small holes sits in thick oil'],[10.4,13.6,'A bump pushes the wheel up and squeezes the spring'],[14.1,17.4,'Oil must squeeze through the holes, which slows the piston'],[17.7,20.2,'Without the oil, the car would keep bouncing'],[20.6,99,'Squeeze, slow, settle. Done.']],
 labels:[[3.8,6.1,()=>[1.25,sp.userData.mid,.4],330,-60,'Spring'],[4.1,6.1,()=>[-.6,low.position.y+.6,.7],-330,60,'Oil tube'],[7,9.9,()=>[.35,pist.getWorldPosition(V3(0,0)).y,.6],-420,-60,'Piston with holes'],[18,20.1,()=>[.3,low.position.y+.9,0],380,60,'No oil'],[7.3,9.9,()=>[.3,low.position.y+.7,.05],380,60,'Oil']],
 update(t){const[y,,w]=at(t),rel=y-w;wheel.position.y=AX+w;wheel.rotation.z=t*SP/WR;low.position.y=LO+w;pist.position.y=LO+1.75+y;setSpring(sp,LO+w+1.16,LO+1.75+y+3.53);sp.userData.mid=LO+w+2.9;bm.position.x=-t*SP*-1*-1;const o=E(6.1,6.8,t)*(1-E(20.4,21.2,t)),oil0=1-E(17.4,17.8,t)*(1-E(20.4,21,t));fade(lf,1-o);fade(oilm,oil0);const py=LO+1.75+y;
  const lo=[-.42,py-.9,.2],hi=[-.42,py+.9,.2];const k=o*oil0*clampf(Math.abs(at(t)[1]-at(t)[3])*1.2);f.set((u,i)=>V3((i%2?-.42:.42)+Math.sin(i*5)*.25*Math.abs(u-.5)*2,py+(u-.5)*2.2,.3),-rel*1.1,k)},
 events:[[0,'whir',23],[2,'clunk'],[11.1,'clunk'],[11.2,'air',1],[14.9,'clunk'],[15,'gulp'],[15.4,'gulp'],[15.8,'gulp'],[18,'clunk']]});
