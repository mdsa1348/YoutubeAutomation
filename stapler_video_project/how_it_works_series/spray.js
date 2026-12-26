import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,spring,setSpring,V3,kf,show,flow,fade,clampf,poly,ex} from './kit.js';
const PI=Math.PI;floor(-.05);const can=[[0,.15],[.9,.45],[1.5,.05],[1.75,0],[1.8,.1],[1.8,6],[1.65,6.45],[1.0,6.95],[1.0,7.1],[.88,7.1],[.88,6.88],[1.55,6.36],[1.68,5.95],[1.68,.2],[1.5,.18],[.9,.58],[0,.28]];
mk(rev(can,'back'),steel(0xc3ccd3));const front=grp();mk(rev(can,'front'),red(),front);{const l=mk(new T.CylinderGeometry(1.81,1.81,2.6,60,1,true,-.9,1.8),M(0xffffff,0,.6),front);l.position.y=3.2}
const liq=mk(rev([[0,.3],[.9,.6],[1.5,.2],[1.66,.22],[1.66,3.6],[0,3.6]],'back'),M(HOT,0,.25,{transparent:true,opacity:.5,depthWrite:false}));
// valve cup fixed in the lid
const cup=[[.2,7.02],[.95,7.02],[.95,7.12],[.2,7.12]],body=[[.42,7.02],[.56,7.02],[.56,5.5],[.26,5.3],[.26,.75],[.15,.75],[.15,5.38],[.42,5.62]];mk(rev(cup,'back'),steel(0x8f9ca7));mk(rev(body,'back'),M(0xf4f7f9,.05,.4));const bf=grp();mk(rev(body,'front'),M(0xf4f7f9,.05,.4),bf);mk(rev(cup,'front'),steel(0x8f9ca7),front);
mk(rev([[.185,6.72],[.42,6.72],[.42,7.02],[.185,7.02]],'back'),M(0x2d3640,.05,.8));
const mov=grp(),st=[[.09,6.62],[.175,6.62],[.175,8],[.09,8]];mk(rev([[.09,6.95],[.175,6.95],[.175,8.0],[.09,8.0]],'back'),M(BLU,.05,.4),mov);mk(rev([[0,6.35],[.3,6.35],[.3,6.6],[.175,6.6],[.175,6.76],[0,6.76]],'back'),M(BLU,.05,.4),mov);mk(box(-.175,-.09,6.7,7,-.17,0,0),M(BLU,.05,.4),mov);
const sf=grp(mov);mk(rev([[.09,6.95],[.175,6.95],[.175,8.0],[.09,8.0]],'front'),M(BLU,.05,.4),sf);
const btn=M(0xf4f7f9,.05,.4);{const p=[[-.75,7.7],[-.1,7.7],[-.1,8.35],[.75,8.35],[.75,8.75],[-.75,8.95]];mk(ex(poly(p),-.55,0),btn,mov);mk(box(.1,.75,7.7,8.2,-.55,0,0),btn,mov);mk(box(-.1,.1,7.7,8.35,-.55,-.1,0),btn,mov);mk(box(.1,.75,8.2,8.35,-.55,-.1,0),btn,mov);mk(box(.62,.75,8.31,8.36,-.1,0,0),dark(),mov)}
const bff=grp(mov);mk(ex(poly([[-.75,7.7],[.75,7.7],[.75,8.75],[-.75,8.95]]),.02,.55,.04),M(0xf4f7f9,.05,.4),bff);
const sp=mk(spring(.3,.035,5),steel(0x7d8b96));const up=flow(30,.075,0xd9480f),mist=flow(150,.05,HOT),gas=flow(46,.06,0x3d8fd6),h=n=>{const x=Math.sin(n*127.1+3)*43758.5;return x-Math.floor(x)};
const PR=t=>kf([[0,0],[9.9,0],[10.8,1],[18.4,1],[19.1,0],[24,0]],t);
show({title:'How a spray can works',dur:23,
 cam:[[0,16,8,28,1,4.6],[2.6,12,7,27,1,4.6],[3.8,4,5,24,.4,4.5],[6.2,3,5,23.6,.4,4.5],[7.2,3,5,20,0,4.4],[9.6,2,5,19.6,0,4.4],[10.4,2,5,10.5,.2,7.4],[13.3,1,5,10.2,.2,7.4],[14.2,2,5,20,.8,4.6],[16.2,3,5,19.6,.8,4.8],[16.9,4,5,10.5,2.1,7.9],[18.9,5,5,10.3,2.1,7.9],[20.2,12,7,27,1,4.6],[23,16,8,26.6,1,4.6]],
 steps:[[2.9,6.1,'A can holds paint, plus gas squeezed under pressure'],[6.6,9.7,'The gas pushes down on the paint, all the time'],[10,13.4,'Press the button: a small hole in the valve opens'],[13.8,16.4,'The gas forces paint up the tube and out'],[16.7,19,'A tiny nozzle breaks the paint into fine mist'],[20.2,99,'Squeeze, open, spray. Done.']],
 labels:[[3.8,6.1,[1.1,5,-.4],330,-60,'Gas'],[4.1,6.1,[1.1,2,-.2],330,40,'Paint'],[4.4,6.1,[-.2,2.8,.2],-370,60,'Tube'],[4.7,6.1,[-.4,6.3,.2],-370,-40,'Valve'],[10.9,13.2,()=>[-.13,6.85+mov.position.y,.05],-380,-60,'Hole opens'],[11.2,13.2,[.3,6,.1],330,120,'Spring'],[17,18.9,()=>[.75,8.33+mov.position.y,0],-60,-230,'Nozzle']],
 arrows:[[7,9.6,[-1,5.1,.1],[-1,4,.1],'#3d8fd6'],[7,9.6,[1,5.1,.1],[1,4,.1],'#3d8fd6'],[10.2,12.6,()=>[0,10.1+mov.position.y,0],()=>[0,9.3+mov.position.y,0]]],
 update(t){const p=PR(t);mov.position.y=-.3*p;setSpring(sp,5.62,6.35-.3*p);const o=E(2.7,3.4,t)*(1-E(19.4,20.2,t));fade(front,1-o);fade(bf,1-o);fade(sf,1-o);fade(bff,1-o);const k=E(.7,1,p),y=mov.position.y;
  up.set([[0,.8,.02],[0,5.5,.02],[-.36,5.9,.02],[-.36,6.45,.04],[-.13,6.86+y,.06],[0,7.1+y,.02],[0,8.27+y,.02],[.75,8.3+y,.02]],t*.5,k*o);
  mist.set((u,i)=>{const s=u*5.2,a=h(i)*2*PI,q=Math.sqrt(h(i+400))*s*.24;return V3(.8+s,8.33+y+q*Math.sin(a)-s*s*.012,q*Math.cos(a))},t*1.1,k);
  gas.set((u,i)=>{const a=h(i)*PI,q=1.45*Math.sqrt(h(i+40));const x=q*Math.cos(a+.3*Math.sin(t*2+i));return V3(Math.abs(x)<.65?Math.sign(x||1)*.75:x,3.8+(h(i+9)*2.4+.25*Math.sin(t*3+i*2)),-.35*q*Math.sin(a)-.1)},.5,o);for(const m of gas.m)m.scale.setScalar(o);liq.visible=o>.05},
 events:[[6.7,'slide',2],[10.1,'click'],[10.8,'air',2.6],[12.8,'air',3],[15.2,'air',3.4],[18.7,'click']]});
