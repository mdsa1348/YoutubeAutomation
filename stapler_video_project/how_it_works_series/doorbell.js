import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,cylX,cylZ,ring,bar,V3,kf,show,flow,fade,clampf,pipe,decal,spring} from './kit.js';
// flat board seen from the front. Magnet pulls the arm to the left, the ball hits the gong
const PI=Math.PI;floor(-4.2);mk(box(-4.9,5.1,-3.7,4.4,-.6,-.35,.1),M(0xd9b98a,0,.7));mk(box(-3,3.2,-4.2,-3.6,-1.4,.3,.05),dark());
const cop=()=>M(HOT,.5,.35),w=(p,c)=>mk(pipe(p.map(q=>[q[0],q[1],q[2]??-.2]),.055,120),c||M(0x4a5a66,.1,.5));
// magnet: iron cores and copper coils
for(const y of[-1.4,0]){mk(cylX(.24,-3.0,-.55).translate(0,y,0),steel());for(const x of[-2.75,-.95])mk(cylX(.68,x,x+.12).translate(0,y,0),dark());const g=grp();g.position.set(-2.62,y,0);g.rotation.z=-PI/2;const c=mk(spring(.5,.075,11),cop(),g);c.scale.y=1.65}mk(box(-3.2,-2.95,-1.75,.35,-.3,.3,.04),steel(0x7d8b96));mk(box(-3.15,-3,-1.2,-.9,-.36,-.2,0),dark());
// arm, hammer, spring strip
const PY=-2.5,arm=grp();arm.position.y=PY;mk(box(-.05,.05,-.1,.7,-.22,.22,.01),steel(0xc3ccd3),arm);mk(box(-.16,.16,.65,3.0,-.28,.28,.04),steel(0x6f7d88),arm);mk(cyl(.06,2.95,5.1),steel(),arm);mk(new T.SphereGeometry(.27,28,20).translate(0,5.1,0),red(),arm);mk(box(.16,.33,2.55,2.85,-.13,.13,.03),M(YEL,.6,.3),arm);mk(box(-.35,.35,-3.0,-2.55,-.35,.3,.05),dark());
const GX=-2.02,GY=2.6;mk(rev([[0,.72],[.5,.66],[1,.4],[1.27,.02],[1.27,-.08],[1.18,-.06],[.9,.3],[.45,.54],[0,.6]]).rotateX(PI/2).translate(GX,GY,-.1),M(0xe8c15a,.75,.22));mk(cylZ(.16,-.4,.72).translate(GX,GY,0),steel());
// contact screw
mk(cylX(.1,.42,1.7).translate(0,.2,0),steel());mk(rev([[0,0],[.1,.14],[0,.14]]).rotateZ(-PI/2).translate(.33,.2,0),M(YEL,.6,.3));mk(box(1.0,1.35,-.1,.5,-.36,.25,.05),dark());mk(cylX(.24,1.65,1.85).translate(0,.2,0),steel(0x7d8b96));
// button
mk(box(2.5,4.3,-.1,.15,-.36,.25,.04),dark());for(const x of[2.95,3.85])mk(box(x-.25,x+.25,.15,.35,-.2,.2,.02),M(YEL,.6,.3));for(const x of[2.62,4.18])mk(box(x-.1,x+.1,.15,1.5,-.36,.25,.03),dark());mk(box(2.52,3.15,1.35,1.55,-.36,.25,.03),dark());mk(box(3.65,4.28,1.35,1.55,-.36,.25,.03),dark());
const btn=grp();mk(cyl(.2,.55,1.7).translate(3.4,0,0),red(),btn);mk(cyl(.55,1.7,1.95).translate(3.4,0,0),red(),btn);mk(box(2.8,4.0,.42,.56,-.18,.18,.02),M(YEL,.6,.3),btn);
// battery and wires
mk(cylX(.5,2.0,3.9).translate(0,-2.3,.2),dark());mk(cylX(.505,3.2,3.9).translate(0,-2.3,.2),M(HOT,.2,.4));mk(cylX(.2,3.9,4.05).translate(0,-2.3,.2),steel());const pl=decal('+',.5,.5,'#fff',420);pl.position.set(3.55,-2.3,.72);S.add(pl);
w([[4.05,-2.3,.2],[4.6,-2.2],[4.75,-1],[4.6,.1],[4.05,.25]]);w([[2.75,.25],[2.35,.1],[2.1,.2],[1.75,.2,0]]);w([[0,-2.9],[-.7,-3.2],[-2.6,-3.1],[-2.9,-2.4],[-2.62,-1.95]]);w([[-2.62,.5],[-3.2,.75],[-3.9,.2],[-3.95,-2.8],[-3.2,-3.45],[.8,-3.4],[1.5,-2.6],[2.0,-2.3,.2]]);
const PTH=[[4.05,-2.3,.35],[4.6,-2.2,.1],[4.75,-1,.1],[4.6,.1,.1],[4.05,.25,.3],[2.75,.25,.3],[2.35,.1,.1],[2.1,.2,.1],[1.85,.2,.4],[.2,.2,.4],[0,-.1,.42],[0,-2.9,.42],[-.7,-3.2,.1],[-2.6,-3.1,.1],[-2.9,-2.4,.1],[-2.62,-1.95,.2],[-2.4,-1.4,.62],[-1.1,-1.4,.62],[-1.1,0,.62],[-2.4,0,.62],[-2.62,.5,.2],[-3.2,.75,.1],[-3.9,.2,.1],[-3.95,-2.8,.1],[-3.2,-3.45,.1],[.8,-3.4,.1],[1.5,-2.6,.1],[2.0,-2.3,.35]],cur=flow(64,.1,0xffe25e);
const field=[];for(const y of[-1.4,0]){const m=mk(new T.SphereGeometry(1,24,18),new T.MeshBasicMaterial({color:HOT,transparent:true,opacity:.3,depthWrite:false}));m.position.set(-.5,y,0);m.castShadow=false;field.push(m)}
const AM=.116,tb=[],hits=[];{let p=0;for(let i=0;i<=24*120;i++){const t=i/120;if(t>=16.5&&!(t>21&&p%1<.03)){const o=p;p+=mix(.7,5.5,E(16.5,19.4,t))/120;if(Math.floor(p-.5)>Math.floor(o-.5))hits.push([t,'ding'])}tb.push(p)}}
const TH=t=>t<2.6?AM*(1-Math.cos(2*PI*5.5*t))/2*(1-E(2.2,2.6,t)):t<16.5?AM*kf([[10.2,0],[11.2,1],[11.5,.8],[15.1,.8],[16.3,0]],t):AM*(1-Math.cos(2*PI*tb[Math.min(tb.length-1,Math.round(t*120))]))/2;
for(let i=0;i<12;i++)hits.push([.09+i/5.5,'ding']);
const PR=t=>1-E(2.4,2.8,t)*(1-E(6.7,7.2,t))-E(21,21.4,t);
show({title:'How an electric doorbell works',dur:23,
 cam:[[0,20,9,23,.2,.3],[2.6,14,8,22,.2,.3],[3.8,5,5,20,.1,.1],[6.2,3,5,19.6,.1,.1],[7,3,5,18.5,.3,-.2],[9.2,2,5,18.2,.3,-.2],[10,2,5,13.5,-.9,.9],[12.2,1,5,13.2,-.9,.9],[13,2,6,9,-.1,.1],[14.9,1,6,8.8,-.1,.1],[15.8,2,5,14.5,-.4,.6],[18.8,4,5,15.5,-.2,.4],[20,14,8,21.5,.1,.3],[23,20,9,22.5,.1,.3]],
 steps:[[2.9,6.1,'A small electric magnet can ring a bell many times a second'],[6.6,9.3,'Press the button, and current flows round the circuit'],[9.7,12.3,'The coils become a magnet and pull the arm: ding!'],[12.7,14.9,'That opens a gap, so the current and magnet switch off'],[15.2,18.8,'The arm springs back, the gap closes, and it repeats'],[19.6,99,'Pull, ding, spring back, again. Done.']],
 labels:[[3.8,6.1,[-2.6,3.2,.3],-230,-60,'Bell'],[4,6.1,[-2.2,0,.6],-330,30,'Coils'],[4.2,6.1,()=>arm.localToWorld(V3(0,4.2,0)),260,-150,'Arm'],[4.4,6.1,[3.5,1.9,.3],190,-130,'Button'],[4.6,6.1,[3,-2.3,.6],260,120,'Battery'],[13,14.9,[.26,.2,.2],260,-190,'Gap']],
 arrows:[[6.7,8.2,[3.4,3.6,.3],[3.4,2.4,.3]],[10,12.1,[1.2,1.6,.4],[.2,1.6,.4]],[15.3,16.4,[-.9,1.3,.4],[.3,1.3,.4]]],
 update(t){const th=TH(t),p=PR(t);arm.rotation.z=th;btn.position.y=-.07*p-.0;const on=(p>.95?1:0)*clampf(1-th/AM*5);cur.set(PTH,t*.13,on);for(const m of field){m.scale.set(.42,.6,.5);m.material.opacity=.42*on;m.visible=on>.02}},
 events:[[7,'click'],[7.3,'hum',2.8,120],[11.2,'ding'],[12.9,'tick'],[15.2,'slide',1],[16.3,'click'],[21.2,'click'],...hits]});
