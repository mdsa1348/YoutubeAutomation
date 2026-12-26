import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,cylX,cylZ,ring,bar,V3,kf,show,flow,fade,clampf,pipe,poly,ex} from './kit.js';
// tank with the front removed. x from -3 to 3, y from 0 to 4.4
const PI=Math.PI,cer=M(0xf6f8f9,.05,.25),cer2=M(0xe6ebee,.05,.35);floor(-4.2);
mk(box(-3.2,3.2,0,4.4,-1.35,-1.15,.04),cer);for(const s of[-1,1])mk(box(s<0?-3.2:3,s<0?-3:3.2,0,4.4,-1.35,1.15,.04),cer);for(const[a,b]of[[-3.2,-.55],[.55,3.2]])mk(box(a,b,-.2,0,-1.35,1.15,.03),cer);mk(box(-.56,.56,-.2,0,-1.35,-.5,0),cer);mk(box(-.56,.56,-.2,0,.5,1.15,0),cer);
const lid=mk(box(-3.35,3.35,4.45,4.75,-1.5,1.35,.1),M(0xe6ebee,.05,.35));const front=grp();mk(box(-3.2,3.2,-.2,4.4,1.0,1.2,.05),M(0xf6f8f9,.05,.25),front);
// bowl below
mk(rev([[.42,-.2],[.56,-.2],[.56,-1.3],[.42,-1.3]],'back'),cer2);const bowl=[[.42,-1.3],[.75,-1.3],[2.4,-1.35],[2.5,-1.55],[2.0,-2.6],[1.1,-3.3],[1.1,-4.2],[.9,-4.2],[.9,-3.4],[.5,-3.35],[1.75,-2.5],[2.2,-1.6],[.42,-1.5]];mk(rev(bowl,'back'),cer);const bf=grp();mk(rev(bowl,'front'),M(0xf6f8f9,.05,.25),bf);mk(rev([[.42,-.2],[.56,-.2],[.56,-1.3],[.42,-1.3]],'front'),M(0xe6ebee,.05,.35),bf);
const wm=()=>M(BLU,.05,.15,{transparent:true,opacity:.42,depthWrite:false});const water=mk(new T.BoxGeometry(5.98,1,2.1),wm());water.castShadow=false;water.position.z=-.08;const bw=mk(rev([[0,-3.3],[.55,-3.3],[1.45,-2.75],[0,-2.75]],'back'),wm());
// flapper, chain, handle
mk(ring(.5,.72,-.0,.14,.02).rotateX(-PI/2),dark());const flap=grp();flap.position.set(.75,.16,0);mk(cyl(.66,0,.16).translate(-.75,0,0),red(),flap);mk(rev([[0,-.3],[.2,-.25],[.4,0],[0,0]]).translate(-.75,0,0),red(),flap);mk(box(-.2,.12,-.02,.14,-.3,.3,.02),red(),flap);mk(cylZ(.08,-.5,.5),steel(),flap);
mk(cyl(.22,0,3.95).translate(1.35,0,-.35),M(0xdfe6ea,.05,.4));mk(rev([[.22,3.95],[.34,4.05],[.3,4.05],[.18,3.95]]).translate(1.35,0,-.35),M(0xdfe6ea,.05,.4));
const hd=grp();hd.position.set(-2.4,3.75,.6);mk(cylZ(.12,-.1,.75),steel(),hd);mk(box(-.7,.15,-.13,.13,.72,.9,.05),steel(0xc3ccd3),hd);mk(box(0,2.6,-.07,.07,-.12,.02,.02),M(HOT,.2,.4),hd);const chain=bar(.035,steel(0x55697a));
// fill valve and float
const FX=-2.35,fv=grp();mk(cyl(.17,-.8,3.0).translate(FX,0,-.35),steel(0xdfe6ea));mk(cyl(.3,2.8,3.25).translate(FX,0,-.35),dark());const arm=grp();arm.position.set(FX,3.05,-.35);mk(cylZ(.1,-.2,.35),steel(),arm);const ab=bar(.06,steel(),S),fb=mk(new T.SphereGeometry(.5,32,24),M(YEL,.05,.4));
mk(pipe([[FX,3.1,-.35],[FX-.25,3.0,-.2],[FX-.33,2.3,-.1],[FX-.33,.5,-.1]],.08,40),steel(0xdfe6ea));mk(pipe([[-4.6,-2.6,-.35],[-3.4,-2.6,-.35],[FX,-2.2,-.35],[FX,-.6,-.35]],.14,50),steel(0x9aa7b1));
const HI=3.45,LO=.35,LV=t=>t<8.3?HI:t<11.6?mix(HI,LO,((t-8.3)/3.3)**1.15):t<13?LO+.05*(t-11.6):mix(LO+.07,HI,1-(1-clampf((t-13)/4.6))**1.35);
const down=flow(46,.1,0x3d8fd6),fill=flow(26,.07,0x3d8fd6),h=n=>{const x=Math.sin(n*127.1+3)*43758.5;return x-Math.floor(x)};
const HA=t=>kf([[0,0],[6.8,0],[7.9,.36],[8.9,.36],[9.7,0],[24,0]],t),FL=t=>kf([[0,0],[7.2,0],[8.1,1.05],[11.2,1.0],[11.8,0],[24,0]],t);
show({title:'How a toilet tank works',dur:23,
 cam:[[0,20,12,27,-.2,.4],[2.6,15,11,26,-.2,.4],[3.8,6,8,20,-.2,1.2],[6.2,4,8,19.6,-.2,1.2],[7,4,10,15,-.2,1.9],[9.4,3,10,14.6,-.2,1.6],[10.2,6,9,22,-.2,.2],[12.2,4,9,21.6,-.2,.2],[13.2,3,8,15.5,-.6,1.7],[18.9,-1,8,15,-.6,1.9],[20.2,14,11,25.5,-.2,.4],[23,18,12,25,-.2,.4]],
 steps:[[2.9,6.1,'The tank stores water, ready for one big rush'],[6.6,9.5,'Press the handle: a chain lifts the flap'],[9.8,12.4,'Water rushes down, and the flap drops shut again'],[13,15.9,'The float has dropped, so the valve lets in new water'],[16.2,19.2,'The float rises with the water and shuts the valve'],[20.2,99,'Lift, rush, refill, stop. Done.']],
 labels:[[3.8,6.1,[0,.35,.6],330,120,'Flap'],[4.1,6.1,()=>fb.position.clone(),120,-130,'Float'],[4.4,6.1,[-2.9,3.75,1.4],-250,-90,'Handle'],[4.7,6.1,[1.35,3.6,-.2],330,-60,'Overflow pipe'],[13.4,15.8,[FX,3.1,0],-260,-90,'Valve open'],[17.7,19.2,[FX,3.1,0],-260,-90,'Valve shut']],
 arrows:[[6.8,9,[-3.4,4.9,1.6],[-3.4,4.1,1.6]],[14,18,()=>[1.95,water.position.y+water.scale.y/2-.9,.9],()=>[1.95,water.position.y+water.scale.y/2-.1,.9],'#3d8fd6']],
 update(t){const L=LV(t),ha=HA(t),f=FL(t);water.scale.y=L;water.position.y=L/2+.0;hd.rotation.z=ha;flap.rotation.z=-f;chain.set(hd.localToWorld(V3(2.4,0,-.05)),flap.localToWorld(V3(-.75,.16,0)));
  const d=clampf((L-3.05+.05)/2.35,-1,1),AR=2.0,ay=Math.max(-2.2,Math.min(.4,L-3.05)),ang=Math.asin(clampf(ay/AR,-.96,.96)),e=V3(FX+AR*Math.cos(ang),3.05+AR*Math.sin(ang),-.35);arm.rotation.z=ang;ab.set(V3(FX,3.05,-.35),e);fb.position.copy(e);
  down.set((u,i)=>{const a=h(i)*2*PI,r=.36*Math.sqrt(h(i+99));if(u<.35){const k=u/.35;return V3(mix((h(i+7)-.5)*3,r*Math.cos(a),E(0,1,k)),mix(1.1,.1,k),mix(-.3,r*Math.sin(a),k))}const k=(u-.35)/.65;return V3(r*Math.cos(a)*(1+k*1.2),mix(.1,-2.9,k),r*Math.sin(a)*.6+.05)},t*1.1,E(7.6,8.4,t)*(1-E(11,11.6,t)));
  const q=(L<HI-.03&&t>8.6)?1:0;fill.set([[FX,-.5,-.1],[FX,2.9,-.1],[FX-.25,3,-.05],[FX-.33,2.3,.05],[FX-.33,.45,.05],[FX-.2,.3,.1]],t*.55,q*(1-E(17.1,17.6,t))*E(8.6,9.4,t));bw.position.y=0;
  const o=E(2.7,3.4,t)*(1-E(19.4,20.2,t));fade(front,1-o);fade(lid,1-o*.85);fade(bf,1-E(9.4,10,t)*(1-E(19.4,20.2,t)))},
 events:[[6.9,'click'],[7.5,'clunk'],[8,'air',3.6],[8.4,'gulp'],[8.9,'gulp'],[9.5,'gulp'],[10.2,'gulp'],[10.9,'gulp'],[11.7,'clunk'],[12.2,'air',5.2],[17.6,'click']]});
