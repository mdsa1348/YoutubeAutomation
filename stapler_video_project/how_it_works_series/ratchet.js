import {T,S,M,steel,red,dark,HOT,YEL,mk,grp,floor,E,mix,poly,ex,plate,cylZ,ring,box,kf,show,fade,V3,spring,setSpring} from './kit.js';
// wheel turns clockwise only. Steep tooth faces look anticlockwise, where the pawl pushes.
const PI=Math.PI,N=16,P=2*PI/N,LO=1.75,HI=2.08;floor(-4.2);const rad=f=>mix(LO,HI,f);
const wheel=grp(),hand=grp();{const p=[];for(let i=0;i<N;i++)for(let k=0;k<=8;k++){const a=(i+k/8*.995)*P,r=rad(k/8);p.push([r*Math.cos(a),r*Math.sin(a)])}const s=poly(p),h=new T.Path;h.setFromPoints([...Array(6)].map((_,i)=>new T.Vector2(.92*Math.cos(i*PI/3),.92*Math.sin(i*PI/3))));s.holes.push(h);mk(ex(s,-.3,.3),steel(0xa7b2bb),wheel);
 mk(ex(poly([...Array(6)].map((_,i)=>[.9*Math.cos(i*PI/3),.9*Math.sin(i*PI/3)])),-.9,.55,.04),M(YEL,.5,.35),wheel);mk(cylZ(.45,-4,-.9),M(YEL,.5,.35),wheel);mk(ring(0,.12,.55,.6,.01).translate(.55,0,0),M(0x2d3640),wheel)}
mk(box(-3.5,3.5,-4.2,3.2,-2.2,-1.5,.05),M(0xc99a63,0,.8));
// head and handle
const PX=1.35,PY=2.62;{const o=[],R=3.35;for(let i=0;i<=50;i++){const a=.32+(2*PI-.64)*i/50;o.push([R*Math.cos(a),R*Math.sin(a)])}o.push([9.5,-.62],[9.5,.62]);const s=poly(o),h=new T.Path;const q=[];for(let i=0;i<=60;i++){const a=.62+(2*PI-.42)*i/60;const c=a>PI*.36&&a<PI*.66+.0?1:0;q.push([ (2.18)*Math.cos(a),(2.18)*Math.sin(a)])}
 const pts=[];for(let i=0;i<=80;i++){const a=i/80*2*PI,d=a*180/PI;const r=d>38&&d<112?2.98:2.17;pts.push(new T.Vector2(r*Math.cos(a),r*Math.sin(a)))}h.setFromPoints(pts);s.holes.push(h);mk(ex(s,-.34,.34,.05),red(),hand);
 const b=poly(o);mk(ex(b,-.5,-.34,.03),dark(),hand);mk(box(5.6,9.6,-.7,.7,-.5,.5,.12),dark(),hand)}
const cover=grp(hand);{const o=[];for(let i=0;i<=60;i++){const a=i/60*2*PI;o.push([3.2*Math.cos(a),3.2*Math.sin(a)])}mk(plate(o,[[0,0,1.05]],.36,.5,.03),steel(0xc3ccd3),cover)}
// pawl: pivot at angle ~63 deg, tip pushes at angle 90 deg on the clockwise side... tip angle is TIP
const PV=[2.62*Math.cos(1.0),2.62*Math.sin(1.0)],TIP=1.62;
const pawl=grp(hand);pawl.position.set(PV[0],PV[1],0);const tip=[LO*Math.cos(TIP)-PV[0],LO*Math.sin(TIP)-PV[1]];
{const L=Math.hypot(...tip),ux=tip[0]/L,uy=tip[1]/L,nx=-uy,ny=ux;const at=(a,b)=>[ux*a+nx*b,uy*a+ny*b];mk(ex(poly([at(-.2,-.24),at(-.2,.24),at(L*.7,.2),at(L,.02),at(L-.02,-.3),at(L*.5,-.3)]),-.27,.27,.02),M(HOT,.2,.35),pawl);mk(cylZ(.13,-.36,.42),steel(),pawl)}
const HA=t=>kf([[0,.1],[1.2,-.35],[2.4,.1],[6.4,.1],[9.2,-.62],[10,-.62],[13,.42],[13.8,.42],[15.2,-.62],[16.2,.42],[17.2,-.62],[18.2,.42],[19.2,-.62],[20.4,.1],[22.5,.1]],t);
// wheel only follows downward strokes, one whole tooth at a time
const tab=[];{let h0=HA(0),w=0;const base=TIP;let rel=0;for(let i=0;i<=22.5*240;i++){const h=HA(i/240);rel+=h-h0;h0=h;while(rel>=P)rel-=P;if(rel<0){w+=rel;rel=0}tab.push([w,rel/P])}}
const at=t=>tab[Math.min(tab.length-1,Math.round(t*240))];
const clicks=[];for(let i=1;i<tab.length;i++)if(tab[i-1][1]>.8&&tab[i][1]<.2)clicks.push([i/240,'tick']);
show({title:'How a ratchet wrench works',dur:22.5,
 cam:[[0,16,20,25,3,-.5],[2.6,12,18,24,3,-.5],[3.8,5,12,16,1.7,.2],[6.2,4,12,15.6,1.7,.2],[7.2,2,12,12.5,1,.2],[9.6,2,12,12.2,1,.2],[10.6,3,14,7,.3,1.8],[13.2,2,14,6.7,.3,1.8],[14.4,8,14,17,2,.2],[19,8,14,16.6,2,.2],[20.3,15,18,23.5,3,-.5],[22.5,17,18,23,3,-.5]],
 steps:[[2.9,6.1,'A small pawl decides which way the wheel can turn'],[6.5,9.6,'Push down: the pawl locks on a tooth and turns the bolt'],[10.1,13.2,'Pull back: the pawl clicks over the sloped teeth'],[14,19.2,'Push, click, push: the bolt tightens in a small space'],[20.2,99,'Lock one way, slip the other. Done.']],
 labels:[[3.8,6.1,[-1.2,-1.45,.3],-330,110,'Toothed wheel'],[4.1,6.1,()=>hand.localToWorld(V3(.7,2.25,.3)),-330,-90,'Pawl'],[4.4,6.1,[0,0,.6],-430,-10,'Bolt'],[4.7,6.1,()=>hand.localToWorld(V3(4.6,0,.4)),100,-170,'Handle'],[10.8,13,()=>[-1.05,1.45,.3],-330,130,'Wheel stays still']],
 arrows:[[6.8,9.4,()=>hand.localToWorld(V3(3.9,0,.6)).add(V3(0,2.3,0)),()=>hand.localToWorld(V3(3.9,0,.6)).add(V3(0,1.1,0))]],
 update(t){const h=HA(t),[w,f]=at(t);hand.rotation.z=h;wheel.rotation.z=w+HA(0)+TIP;pawl.rotation.z=-(rad(f)-LO)/1.55;fade(cover,1-E(2.7,3.4,t)*(1-E(19.5,20.2,t)))},events:[...clicks,[6.6,'clunk'],[14.1,'clunk'],[16.3,'clunk'],[18.3,'clunk']]});
