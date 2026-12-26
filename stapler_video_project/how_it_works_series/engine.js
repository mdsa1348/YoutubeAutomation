import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,win,poly,ex,box,rev,cyl,spring,setSpring,fade,label,arrow,start} from './common.js';
// crankshaft along z at y=0, cylinder along y. Cut at z=0. Crank radius 1, rod 3.2, so the piston pin moves between y=2.2 and 4.2
floor(-2.5);const PI=Math.PI,RC=1.25,ROD=3.2,CR=.62,TOPD=4.2+CR,HEAD=5.05,V=.62;
const alu=steel(0xb4bec6),cut=M(0xd8402f,.05,.45);
const liner=[[RC,2],[RC+.28,2]];for(let i=0;i<6;i++){const y=2.25+i*.44;liner.push([RC+.28,y],[RC+.75,y],[RC+.75,y+.18],[RC+.28,y+.18])}liner.push([RC+.28,HEAD],[RC,HEAD]);
mk(rev(liner,'back'),alu);const front=grp();mk(rev(liner,'front'),red(),front);
const cr=[[1.75,-.4],[2.02,-.4],[2.02,.4],[1.75,.4]];
const ring=(r0,r1,z0,z1,m,p)=>{const s=new T.Shape;s.absarc(0,0,r1,0,2*PI);const h=new T.Path;h.absarc(0,0,r0,0,2*PI);s.holes.push(h);return mk(ex(s,z0,z1,.03),m,p)};
{const s=new T.Shape,a=.72;s.absarc(0,0,2.15,PI/2+a,PI/2-a+2*PI,false);s.lineTo(1.53,2.05);s.lineTo(1.25,2.05);const h=2.0,b=Math.acos(1.5/h);const pts=[...Array(41)].map((_,i)=>{const q=PI/2-.66-(2*PI-1.32)*i/40;return new T.Vector2(1.95*Math.cos(q),1.95*Math.sin(q))});for(const p of pts)s.lineTo(p.x,p.y);s.lineTo(-1.25,2.05);s.lineTo(-1.53,2.05);s.closePath();
 mk(ex(s,-1.3,0),alu);mk(ex(s,0,1.3,.04),red(),front);const d=new T.Shape;d.absarc(0,0,2.15,0,2*PI);mk(ex(d,-1.5,-1.3,.05),alu);mk(ex(d,1.3,1.5,.05),red(),front);
 mk(box(-2.3,2.3,-2.5,-1.85,-1.5,-.02,.05),dark());mk(box(-2.3,2.3,-2.5,-1.85,.02,1.5,.05),dark(),front)}
// head: thin cut layer with ports, solid behind
mk(box(-2,2,HEAD,7,-1.9,-.36,.04),alu);
const HM=steel(0xc3ccd3),P=(p)=>mk(ex(poly(p),-.38,0),HM);
P([[-.22,HEAD],[.22,HEAD],[.22,7],[-.22,7]].map(p=>p));
for(const s of[-1,1]){P([[s*.26,5.75],[s*.5,5.95],[s*.5,7],[s*.22,7],[s*.22,HEAD],[s*.3,HEAD]]);P([[s*.74,6.05],[s*2,6.05],[s*2,7],[s*.74,7]]);P([[s*.94,HEAD],[s*2,HEAD],[s*2,5.4],[s*1.15,5.4]])}
mk(box(-2,2,HEAD,7,0,1.9,.05),red(),front);
// valves, springs, cams (cam outline is built from the lift curve, so it always touches the valve)
const LIFT=.42,lift=a=>{a=Math.atan2(Math.sin(a),Math.cos(a));const w=.95;return Math.abs(a)<w?LIFT*Math.cos(a/w*PI/2)**2:0};
const valves=[-1,1].map(s=>{const g=grp(),m=steel(0x7d8b96),vm=M(s<0?BLU:0x8b6f63,.4,.35);mk(rev([[0,0],[.33,0],[.33,.05],[.12,.3],[.075,.45],[.075,2.75],[0,2.75]]),vm,g);mk(cyl(.27,2.6,2.75),m,g);g.position.x=s*V;const sp=mk(spring(.2,.03,5),steel(0xe4e9ec));sp.position.x=s*V;
 const r0=.42,sh=new T.Shape,pts=[];for(let i=0;i<=160;i++){const a=i/160*2*PI,h=r0+lift(a),dh=(lift(a+.001)-lift(a-.001))/.002;pts.push([h*Math.cos(a)-dh*Math.sin(a),h*Math.sin(a)+dh*Math.cos(a)])}
 const c=grp();c.position.set(s*V,HEAD+2.75+r0+.0,0);mk(ex(poly(pts),-.2,.2,.03),M(YEL,.4,.4),c);mk(cyl(.14,-1.6,.5).rotateX(PI/2),m,c);return{g,sp,c,s}});
// spark plug
const plugM=M(0xf5f5f0,0,.4);mk(cyl(.13,HEAD,7),steel(0x7d8b96));mk(cyl(.17,7,7.7),plugM);mk(cyl(.07,7.7,7.95),steel());mk(cyl(.035,HEAD-.16,HEAD),steel(0xe4e9ec));
const spark=mk(new T.SphereGeometry(.13,20,14),new T.MeshBasicMaterial({color:0xfff3b0}));const glow=new T.PointLight(0xff8a2a,0,9);glow.position.set(0,HEAD-.4,.6);S.add(glow);
// piston, rod, crank
const pis=grp();mk(rev([[0,CR-.25],[.75,CR-.25],[.75,-.5],[RC-.03,-.5],[RC-.03,.2],[RC-.09,.2],[RC-.09,.28],[RC-.03,.28],[RC-.03,.38],[RC-.09,.38],[RC-.09,.46],[RC-.03,.46],[RC-.03,CR],[0,CR]]),steel(0xdde3e7),pis);mk(cyl(.2,-1,1).rotateX(PI/2),steel(0x7d8b96),pis);
const rod=grp();{const s=new T.Shape;s.absarc(0,0,.52,0,2*PI);mk(ex(s,-.17,.17,.04),M(YEL,.4,.4),rod);const u=new T.Shape;u.absarc(0,ROD,.34,0,2*PI);mk(ex(u,-.17,.17,.04),M(YEL,.4,.4),rod);mk(ex(poly([[-.26,.4],[.26,.4],[.18,ROD-.25],[-.18,ROD-.25]]),-.12,.12,.03),M(YEL,.4,.4),rod)}
const crank=grp();for(const z of[-.62,.3]){const s=new T.Shape;s.absarc(0,0,1.45,PI*1.08,PI*1.92,false);s.lineTo(.42,1.1);s.absarc(0,1,.42,0,PI,false);s.closePath();mk(ex(s,z,z+.32,.04),steel(0x6f7d88),crank)}mk(cyl(.3,-.6,.6).rotateX(PI/2).translate(0,1,0),M(HOT,.3,.35),crank);mk(cyl(.32,-2.4,-.3).rotateX(PI/2),steel(0x6f7d88),crank);mk(cyl(.32,.3,2.1).rotateX(PI/2),steel(0x6f7d88),crank);
const fly=grp(crank);ring(1.5,2.1,-2.5,-2.1,dark(),fly);{for(let i=0;i<4;i++){const b=mk(box(-.14,.14,0,1.6,-2.4,-2.2,.02),dark(),fly);b.rotation.z=i*PI/2}}
// gas
const gasM=new T.MeshBasicMaterial({color:BLU,transparent:true,opacity:.3,depthWrite:false});const gas=new T.Mesh(rev([[0,0],[RC-.03,0],[RC-.03,1],[0,1]],'back'),gasM);S.add(gas);
const NP=150,pm=new T.MeshBasicMaterial({color:0xffffff}),dots=new T.InstancedMesh(new T.SphereGeometry(.055,10,8),pm,NP);dots.frustumCulled=false;S.add(dots);const rnd=n=>{const x=Math.sin(n*127.1+3)*43758.5;return x-Math.floor(x)};
const ST=6.2,D=2.8;const ang=t=>t<ST?-8*PI*(1-E(-3.5,ST,t))*1: t<ST+4*D?(()=>{const q=(t-ST)/D,i=Math.min(3,Math.floor(q)),f=q-i;return PI*(i+mix(f,E(0,1,f),.75))})():4*PI+(t<20.8?4*PI*2*((t-17.4)/3.4)**1.6:8*PI+ (t-20.8)*11.8);
const BL=new T.Color(0x3d8fd6),OR=new T.Color(0xff8a2a),GR=new T.Color(0x6b6460),RD=new T.Color(0xd8402f),col=new T.Color,m4=new T.Matrix4;let yP=0;
start({title:'How a car engine works',dur:24,
 cam:[[0,[5,7,26],[-5.8,3.4,0]],[2.6,[2,6,26],[-5.2,3.4,0]],[3.7,[1.2,5,23],[0,3.1,0]],[6,[.8,5,22.5],[0,3.1,0]],[7,[1,5.6,15],[0,3.9,0]],[17.2,[-1,5.4,14.6],[0,3.8,0]],[18.4,[3.5,5,20],[0,2.7,0]],[20.6,[4.5,5,20.5],[0,2.7,0]],[24,[10.5,7,21.5],[0,2.6,0]]],
 cap:[[2.9,6.1,'','Small explosions push a piston, and that turns the wheels'],[6.3,8.9,'1','Intake: the piston drops and pulls in air and fuel'],[9.1,11.7,'2','Compression: both valves close and the mix is squeezed'],[11.9,14.5,'3','Power: a spark burns the mix and drives the piston down'],[14.7,17.3,'4','Exhaust: the piston rises and pushes the burnt gas out'],[17.7,20.6,'','The crankshaft turns up and down into round and round'],[21,99,'','Intake, squeeze, bang, exhaust. Done.']],
 update(t){const th=ang(t),x=Math.sin(th),y=Math.cos(th);crank.rotation.z=-th;yP=y+Math.sqrt(ROD*ROD-x*x);pis.position.y=yP;rod.position.set(x,y,0);rod.rotation.z=Math.asin(x/ROD);
  const cyc=((th%(4*PI))+4*PI)%(4*PI),q=cyc/PI,st=Math.floor(q),f=q-st;
  for(const{g,sp,c,s}of valves){const mid=s<0?PI*.5:PI*3.5,l=lift((cyc-mid)/2);g.position.y=HEAD-l;setSpring(sp,7,HEAD-l+2.6);c.rotation.z=-PI/2-(cyc-mid)/2}
  const top=yP+CR,open=E(2.7,3.4,t)*(1-E(20.6,21.4,t));gas.position.y=top;gas.scale.y=Math.max(.01,HEAD-top);
  const hot=st===2?1-E(.35,1,f)*.45:0;col.copy(st===0?BL:st===1?BL.clone().lerp(RD,f*.6):st===2?OR:GR);gasM.color.copy(col);gasM.opacity=(st===0?.16+.12*f:st===1?.28+.3*f:st===2?.75-.35*f:.4-.15*f)*open;gas.visible=open>.02;
  pm.color.copy(st===0?BL:st===1?BL.clone().lerp(RD,f*.7):st===2?new T.Color(0xffe08a):GR);
  const port=(s,k)=>k<.5?[s*mix(2.3,1.1,k*2),mix(5.75,5.7,k*2)]:[s*mix(1.1,.95,k*2-1),mix(5.7,HEAD-.15,k*2-1)];
  for(let i=0;i<NP;i++){const r=(RC-.12)*Math.sqrt(rnd(i)),a=PI+PI*rnd(i+500),jx=.05*Math.sin(t*9+i),cx=r*Math.cos(a)+jx,cz=r*Math.sin(a)*.9-.03,cy=top+.08+(HEAD-top-.16)*rnd(i+900);let p=[cx,cy,cz],s=1;
   if(st===0){const k=(f*1.15-rnd(i+77)*.8)/.35;if(k<=0)s=0;else if(k<1){const[u,v]=port(-1,Math.min(1,k*1.4)),b=E(.7,1,k);p=[mix(u,cx,b),mix(v,cy,b),mix(-.12,cz,b)]}}
   if(st===3){const k=(f*1.15-rnd(i+77)*.8)/.35;if(k>=1)s=0;else if(k>0){const b=1-E(0,.3,k),[u,v]=port(1,1-Math.max(0,(k-.3)/.7));p=[mix(u,cx,b),mix(v,cy,b),mix(-.12,cz,b)]}}
   m4.makeScale(s*open,s*open,s*open).setPosition(...p);dots.setMatrixAt(i,m4)}dots.instanceMatrix.needsUpdate=true;
  const sk=st===2&&f<.16||st===1&&f>.96;spark.visible=sk&&open>.5;spark.position.set(0,HEAD-.2,0);spark.scale.setScalar(1+.5*Math.sin(t*90));glow.intensity=st===2?60*(1-f)*open:0;
  fade(front,1-open)},
 over(t){const a=i=>win(3.7+i*.3,6.1,t,.3);label([.5,yP+.2,.9],330,40,'Piston',a(0));label([.9,-.6,.6],360,-70,'Crankshaft',a(1));label([-V,6.6,.1],-330,-60,'Valves',a(2));label([0,7.4,.1],330,20,'Spark plug',a(3));
  const w=(i)=>win(ST+i*D+.25,ST+(i+1)*D-.1,t);arrow([-3.6,5.72,0],[-2.5,5.72,0],w(0),'#3d8fd6');label([-3.4,5.9,0],-90,-110,'Air + fuel',w(0));arrow([2.4,5.72,0],[3.5,5.72,0],w(3),'#6b6460');label([3.3,5.9,0],90,-110,'Burnt gas',w(3));
  const dn=Math.max(w(0),w(2)),up=Math.max(w(1),w(3));arrow([2.75,4.6,0],[2.75,3.2,0],dn);arrow([2.75,3.2,0],[2.75,4.6,0],up);label([0,HEAD-.15,0],-360,-20,'Spark',win(11.8,13.2,t,.2))},
 events:[[.1,'motor',5.4],[6.4,'air',2.2],[9.2,'rise',2.3],[11.8,'boom'],[14.8,'air',2.2],[17.5,'motorup',3.3],[20.8,'motor',3],[21,'chime']]});
