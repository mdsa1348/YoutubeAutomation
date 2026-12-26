import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,ex,poly,rev,cylX,cylZ,ring,bar,V3,kf,show,fade,win} from './kit.js';
// everything turns about x. Engine on the left, gearbox on the right.
const PI=Math.PI,rx=g=>g.rotateY(PI/2);floor(-4);
const eng=grp(),pres=grp(),disc=grp(),hs=grp();
mk(box(-7.4,-4.4,-3.2,2.6,-2,2,.15),dark());for(let i=0;i<5;i++)mk(box(-7.2+i*.6,-6.95+i*.6,2.5,2.9,-1.6,1.6,.05),steel(0x6f7d88));mk(box(-7.4,-4.4,-4,-3.1,-1.4,1.4,.05),dark());
mk(cylX(.42,-4.6,-2.6),steel(),eng);mk(rx(ring(0,2.7,-2.6,-1.9,.06)),red(),eng);mk(rx(ring(2.45,2.85,-2.5,-2.1,.03)),steel(0x6f7d88),eng);for(let i=0;i<24;i++){const g=mk(box(-.09,.09,2.8,2.98,-2.45,-2.15,.01),steel(0x6f7d88),grp(eng));g.parent.rotation.order='XYZ';g.rotation.y=PI/2;g.parent.rotation.x=i*PI/12}
mk(rx(ring(1.35,2.25,-.1,.1,.02)),M(HOT,.05,.75),disc);mk(rx(ring(.3,1.5,-.05,.05,.01)),steel(0xc3ccd3),disc);mk(rx(ring(.2,.55,-.22,.22,.03)),steel(0x7d8b96),disc);for(let i=0;i<4;i++)mk(cylX(.16,-.14,.14).translate(0,1.0*Math.cos(i*PI/2+.4),1.0*Math.sin(i*PI/2+.4)),M(YEL,.3,.4),disc);
const markD=mk(box(-.14,.14,1.5,2.2,-.12,.12,.01),M(0xffffff),disc);mk(box(-2.45,-1.88,1.9,2.6,-.12,.12,.01),M(0xffffff),eng);
mk(rx(ring(1.25,2.35,0,.35,.04)),steel(0xaab5bd),pres);
const fing=[...Array(14)].map((_,i)=>{const h=grp(eng),f=grp(h);h.rotation.x=i*2*PI/14;f.position.set(0,1.3,0);mk(box(-.05,.05,-.9,.66,-.14,.14,.02),M(YEL,.5,.35),f);return f});
for(let i=0;i<14;i++){const h=grp(pres);h.rotation.x=i*2*PI/14;mk(cylX(.09,.3,1.92).translate(0,1.8,0),steel(0x7d8b96),h)}mk(cylZ(.16,-.8,.8),steel(),grp()).position.set(1.45,3.6,0);const cover=grp(eng);const cx=[[2.45,-1.95],[2.75,-1.95],[2.75,.35],[2.45,.6],[1.75,.85],[1.75,.72],[2.38,.47],[2.6,.3],[2.6,-1.85],[2.45,-1.85]];const co=mk(rev(cx).rotateZ(-PI/2),M(0x5a6b78,.4,.45),cover);
mk(cylX(.2,-.6,6.4),steel(0xc3ccd3),hs);mk(box(2.0,2.06,-.05,.2,-.2,.2,.01),M(0xffffff),hs);for(let i=0;i<3;i++){const g=mk(box(-.1,.1,.1,.24,-.0,.05,.0),M(HOT),hs);g.visible=false}
mk(rx(ring(.19,2.3,5.2,6.0,.1)),dark(),hs);mk(rx(ring(1.05,2.32,5.35,5.85,.02)),dark(),hs);mk(rx(ring(0,1.4,6.0,6.12,.03)),steel(),hs);for(let i=0;i<5;i++)mk(cylX(.16,6.1,6.2).translate(0,.8*Math.cos(i*1.257),.8*Math.sin(i*1.257)),dark(),hs);mk(box(3.6,4.1,-4,-.2,-.35,.35,.05),dark());mk(rx(ring(.2,.6,3.55,4.15,.03)),dark());
const rel=grp();mk(rx(ring(.24,.78,0,.35,.04)),steel(0x7d8b96),rel);
const ped=grp();ped.position.set(1.45,3.6,0);mk(box(-.13,.13,-3,.3,-.55,-.35,.03),dark(),ped);mk(box(-.13,.13,-3,.3,.35,.55,.03),dark(),ped);mk(box(-.13,.13,0,.3,-.55,.55,.03),dark(),ped);mk(box(.0,2.4,.05,.28,-.12,.12,.03),dark(),ped);mk(box(2.2,3.1,.1,.32,-.5,.5,.06),red(),ped);
const CL=t=>1-E(6.4,7,t)*0-E(10.2,11.4,t)+E(14.8,17,t); // 1 = gripped
const W0=6.5;const tab=[];{let a=0,b=0,w=W0*.0;let wb=W0;for(let i=0;i<=24*240;i++){const t=i/240;a+=W0/240;const c=CL(t);const grip=c>.75?(c-.75)*4:0;wb+=((W0-wb)*grip*7-wb*(1-Math.min(1,grip*4))*1.3)/240;b+=wb/240;tab.push([a,b])}}
show({title:'How a car clutch works',dur:22.5,
 cam:[[0,34,14,26,.2,-.2],[2.6,30,13,25,.2,-.2],[3.8,30,10,21,.2,-.2],[6.2,27,10,20.6,.2,-.2],[7.2,24,8,15,-.5,.1],[9.6,20,8,14.5,-.5,.1],[10.8,22,9,17,.6,.4],[12.6,20,9,16.6,.6,.4],[13.4,28,9,20,.4,0],[14.6,27,9,19.6,.4,0],[15.6,22,9,16.5,.6,.4],[17.4,24,9,16.5,.6,.4],[19,30,10,22,.2,-.2],[22.5,34,13,25,.2,-.2]],
 steps:[[2.9,6.1,'A clutch joins the engine to the wheels, or lets them go'],[6.6,9.7,'Springs press the disc against the engine\'s flywheel'],[10.1,12.7,'Press the pedal: the springs let go of the disc'],[13,14.7,'The engine still spins, but the wheel stops'],[15,18.6,'Release it slowly: the disc grips, and the wheel turns'],[19.8,99,'Grip, let go, grip again. Done.']],
 labels:[[3.8,6.1,[-5.8,2.2,1.6],-150,-150,'Engine'],[4.1,6.1,[5.6,1.9,1],220,-120,'Car wheel'],[4.4,6.1,[-2.3,-2.3,1.2],-330,60,'Flywheel'],[4.7,6.1,()=>ped.localToWorld(V3(2.8,.3,0)),150,-50,'Pedal'],[6.8,9.6,()=>[disc.position.x,1.6,1.1],-150,-170,'Disc'],[7.1,9.6,()=>[pres.position.x+.3,-1.0,1.6],430,60,'Pressure plate'],[7.4,9.6,()=>[.75,.9,.9],330,-150,'Springs'],[11.4,12.7,()=>[disc.position.x-.25,2.1,.5],-280,-160,'Gap']],
 arrows:[[10.2,11.8,()=>ped.localToWorld(V3(2.7,1.7,0)),()=>ped.localToWorld(V3(2.7,.7,0))],[6.8,9.6,[0,2.95,0],[-1.3,2.95,0]]],
 update(t){const c=CL(t),[a,b]=tab[Math.min(tab.length-1,Math.round(t*240))],o=1-c;eng.rotation.x=a;pres.rotation.x=a;disc.rotation.x=b;hs.rotation.x=b;disc.position.x=-1.78+.22*o;pres.position.x=-1.66+.45*o;for(const f of fing){f.position.x=.55;f.rotation.z=mix(.38,-.38,o)}
  rel.position.x=mix(.95,.3,o);ped.rotation.z=-.22*o;fade(cover,1-E(2.7,3.4,t)*.86*(1-E(19.4,20.2,t)))},
 events:[[0,'motor',22],[10.3,'clunk'],[10.5,'slide',1],[14.9,'slide',2],[16.8,'clunk']]});
