import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,win,poly,ex,box,rev,cyl,tube,spring,setSpring,fade,label,arrow,start} from './common.js';
// everything is round about y and cut at z=0
floor(-.05);const soapM=o=>M(HOT,0,.25,{transparent:true,opacity:o,depthWrite:false});
const wall=M(0xf4f7f9,.05,.35),wallR=M(0xe9eef1,.05,.35);
const shell=[[0,0],[1.9,0],[2,.12],[2,4.5],[1.85,4.95],[1.2,5.35],[1.2,5.6],[1.08,5.6],[1.08,5.28],[1.72,4.86],[1.87,4.46],[1.87,.16],[0,.16]];
mk(rev(shell,'back'),M(0x9fc7d6,.05,.3));const front=grp();mk(rev(shell,'front'),M(0x7fb4c8,.05,.25),front);{const l=mk(new T.CylinderGeometry(2.012,2.012,2.4,60,1,true,-.8,1.6),M(0xffffff,0,.6),front);l.position.y=2.5}
const cap=[[.36,5.95],[1.32,5.95],[1.32,5.05],[1.22,5.05],[1.22,5.72],[.36,5.72]];mk(rev(cap,'back'),M(0xd8402f,.05,.4));mk(rev(cap,'front'),red(),front);
const pool=mk(rev([[0,.17],[1.86,.17],[1.86,3.9],[0,3.9]],'back'),soapM(.42));pool.castShadow=false;
// fixed cylinder with the bottom valve seat and dip tube
const CY0=2.7,cylP=[[.52,CY0],[.52,5.72],[.66,5.72],[.66,2.5],[.24,2.2],[.24,.45],[.14,.45],[.14,2.3]];mk(rev(cylP,'back'),wall);const cf=grp();mk(rev(cylP,'front'),wallR,cf);
// moving part: piston, hollow stem, head and spout
const mov=grp(),stem=[[.51,0],[.51,.34],[.3,.42],[.3,2.75],[.17,2.75],[.17,.42],[.09,.26],[.09,0]];mk(rev(stem,'back'),M(BLU,.05,.4),mov);const sf=grp(mov);mk(rev(stem,'front'),M(BLU,.05,.4),sf);
const HM=red();
{mk(ex(poly([[-.75,2.4],[2.95,2.4],[2.95,2.05],[3.45,2.05],[3.45,3.25],[-.75,3.25]]),-.5,-.2,.05),HM,mov);
 const k=M(0xf08a7b,.05,.5);mk(box(-.75,3.45,3.02,3.25,-.21,0,0),k,mov);for(const[a,b]of[[-.75,-.17],[.17,2.95]])mk(box(a,b,2.4,2.68,-.21,0,0),k,mov);mk(box(-.75,-.17,2.68,3.02,-.21,0,0),k,mov);mk(box(3.25,3.45,2.05,3.02,-.21,0,0),k,mov);mk(box(2.83,2.95,2.05,2.4,-.21,0,0),k,mov);
 mk(ex(poly([[-.75,2.4],[2.95,2.4],[2.95,2.05],[3.45,2.05],[3.45,3.25],[-.75,3.25]]),0,.5,.05),red(),front.userData.h=grp(mov))}
const hf=front.userData.h;
const ballM=()=>M(YEL,.2,.3),b1=mk(new T.SphereGeometry(.21,28,20),ballM()),b2=mk(new T.SphereGeometry(.14,28,20),ballM());
const sp=mk(spring(.41,.035,6),steel(0x8896a1));
const liq=soapM(.85);liq.depthWrite=true;const chamber=mk(rev([[0,0],[.5,0],[.5,1],[0,1]],'back'),liq),dip=mk(rev([[0,.45],[.135,.45],[.135,2.36],[0,2.36]],'back'),liq),throat=mk(rev([[0,2.36],[.15,2.36],[.5,2.72],[0,2.72]],'back'),liq),st=mk(rev([[0,0],[.085,0],[.085,.25],[.165,.42],[.165,2.85],[0,2.85]],'back'),liq,mov);
const spout=mk(box(-.16,3.24,2.69,3.01,-.19,-.01,0),liq,mov),tip=mk(box(2.96,3.24,2.05,2.7,-.19,-.01,0),liq,mov);
const dish=mk(rev([[0,0],[1,0],[1.35,.35],[1.25,.35],[.95,.1],[0,.1]]),M(0xffffff,0,.35));dish.position.x=4.2-2;dish.position.x=3.3;
const blob=mk(new T.SphereGeometry(.5,32,20),M(HOT,0,.2)),str=mk(new T.CylinderGeometry(.13,.1,1,18),M(HOT,0,.2));
const NB=9,beads=[...Array(NB)].map(()=>mk(new T.SphereGeometry(.07,14,10),new T.MeshBasicMaterial({color:0xfff0c2})));
const DN=t=>E(6.7,9.4,t)-E(10.4,13.6,t)+E(14.7,15.6,t)-E(15.9,16.9,t)+E(17.2,18.1,t)-E(18.4,19.4,t),STK=1.25;
start({title:'How a soap pump works',dur:23,
 cam:[[0,[6,7.5,22],[-2.6,4.9,0]],[2.6,[3.4,6.8,22],[-2.2,4.8,0]],[3.8,[1,5.8,19.5],[.5,4.2,0]],[6.2,[.8,5.7,19],[.5,4.2,0]],[7.2,[1.6,6.4,17],[1,5,0]],[9.8,[1.5,6,16.5],[1,4.8,0]],[10.6,[.5,4.2,10.5],[.2,3.4,0]],[13.7,[.4,3.8,10],[.2,3.2,0]],[14.8,[1.6,5.6,17],[.8,4,0]],[19.2,[1.4,5.4,16.6],[.8,4,0]],[20.6,[4.6,7,20],[.6,3.9,0]],[23,[5.2,7.2,19.6],[.6,3.9,0]]],
 cap:[[2.9,6.2,'','Two little balls are valves: they let soap move only up'],[6.5,9.8,'1','Press: the piston squeezes soap up through the spout'],[10.2,13.8,'2','Let go: the spring lifts the piston and sucks up new soap'],[14.5,19.2,'3','Down pushes soap out, up fills the pump again'],[20.2,99,'','Press, squirt, refill. Done.']],
 update(t){const k=DN(t),v=(DN(t+.02)-DN(t-.02))/.04,y=4.95-k*STK;mov.position.y=y;const dn=Math.min(1,Math.max(0,v*4)),up=Math.min(1,Math.max(0,-v*4));
  b1.position.y=2.55+up*.26;b2.position.y=y+.46+dn*.24;chamber.position.y=2.7;chamber.scale.y=y-2.7;setSpring(sp,2.78,y);
  const op=E(2.7,3.5,t)*(1-E(19.4,20.3,t));for(const o of[front,cf,sf,hf])fade(o,1-op);for(const o of[dip,chamber,throat,st,spout,tip,pool])o.visible=op>.02;
  const vol=.62*E(7.1,9.5,t)+.2*E(14.9,15.7,t)+.18*E(17.4,18.2,t);blob.visible=vol>.01;const r=Math.cbrt(vol)*.9;blob.position.set(3.3-.0,.1+r*.3,0);blob.scale.set(r*1.5,r*.75,r*1.5);dish.position.x=3.3;
  // the spout tip is above the dish edge; soap falls straight down onto the pile
  const X=3.1;const fl=dn;str.visible=fl>.05;const y0=y+2.08,y1=.1+r*.5;str.position.set(X+.0,(y0+y1)/2,-.0);str.scale.set(fl,y0-y1,fl);
  dish.position.x=X+.45;blob.position.x=X+.1;
  beads.forEach((b,i)=>{const u=((i/NB+(k*1.6)*(v>0?1:-1))%1+1)%1;if(dn>.05){const s=u*6.1;b.position.set(...(s<2.75?[0,y+.1+s,.1]:s<5.8?[s-2.75,y+2.85,.05]:[3.1,y+2.85-(s-5.8)*2,.05]));b.scale.setScalar(dn)}else{b.position.set(0,.5+u*2.6,.16);b.scale.setScalar(Math.max(.001,up))}b.visible=op>.5&&(dn>.05||up>.05)})},
 over(t){const y=mov.position.y,a=i=>win(3.8+i*.3,6.2,t,.3);label([.45,y+.2,.1],420,-40,'Piston',a(0));label([-.41,3.4,.1],-420,-110,'Spring',a(1));label([.05,b2.position.y,.14],-430,-190,'Top ball',a(2));label([.05,b1.position.y,.2],-430,20,'Bottom ball',a(3));label([.2,1.2,.1],430,40,'Tube',a(3));
  const d=win(6.9,9.6,t),u=win(10.6,13.6,t);arrow([.8,y+4.7,0],[.8,y+3.8,0],d);label([0,b2.position.y,.14],-330,-120,'Opens',d);label([0,b1.position.y,.2],-330,-30,'Closed',d);
  label([0,b2.position.y,.14],330,-60,'Closed',u);label([0,b1.position.y,.2],330,60,'Opens',u);arrow([-1.15,3,0],[-1.15,4.1,0],u)},
 events:[[6.7,'slide',2.6],[7.2,'gulp'],[8,'gulp'],[8.8,'gulp'],[9.5,'drop'],[10.4,'slide',3],[11,'gulp'],[11.9,'gulp'],[12.8,'gulp'],[13.6,'click'],[14.8,'gulp'],[15.5,'drop'],[16.9,'click'],[17.3,'gulp'],[18,'drop'],[19.4,'click'],[20.2,'chime']]});
