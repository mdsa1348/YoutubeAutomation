import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,win,poly,ex,box,rev,cyl,tube,fade,label,arrow,start} from './common.js';
// shaft along z, viewer at +z. Field runs from N (left, red) to S (right, blue) = +x.
floor(-3.7);const PI=Math.PI,arcP=(r0,r1,a,b,n=40)=>{const p=[];for(let i=0;i<=n;i++){const q=mix(a,b,i/n);p.push([r1*Math.cos(q),r1*Math.sin(q)])}for(let i=n;i>=0;i--){const q=mix(a,b,i/n);p.push([r0*Math.cos(q),r0*Math.sin(q)])}return poly(p)};
const can=grp();mk(ex(arcP(3.05,3.3,0,2*PI-.0001,120),-2.7,2.4),red(),can);{const s=new T.Shape;s.absarc(0,0,3.3,0,2*PI);const h=new T.Path;h.absarc(0,0,.3,0,2*PI);s.holes.push(h);mk(ex(s,2.4,2.65,.05),M(0xe9eef1,.3,.4),can)}
mk(ex(arcP(.24,.6,0,2*PI-.0001,60),-3,-2.75),dark());mk(box(-.35,.35,-3.7,-.45,-3,-2.75,.03),dark());mk(box(-2.8,2.8,-3.7,-3.35,-3,2.2,.06),dark());
const mN=M(0xd8402f,.1,.45),mS=M(0x3f7fc4,.1,.45);mk(ex(arcP(2.15,2.95,PI*.72,PI*1.28),-2,2,.04),mN);mk(ex(arcP(2.15,2.95,-PI*.28,PI*.28),-2,2,.04),mS);for(const s of[-1,1])mk(box(s<0?-2.95:2.35,s<0?-2.35:2.95,-3.4,-1.5,-1.6,1.6,.03),dark());
const txt=(ch,x)=>{const c=document.createElement('canvas');c.width=c.height=128;const k=c.getContext('2d');k.fillStyle='#fff';k.font='700 110px Arial';k.textAlign='center';k.textBaseline='middle';k.fillText(ch,64,70);const m=new T.Mesh(new T.PlaneGeometry(.75,.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true}));m.position.set(x,0,2.03);S.add(m);return m};const lN=txt('N',-2.55),lS=txt('S',2.55);
// rotor: iron core, coil, split ring. Side A of the coil starts on the right
const rot=grp();mk(cyl(.2,-3.4,4.6).rotateX(PI/2),steel(0xc9d1d7),rot);
{for(let i=0;i<9;i++){const s=new T.Shape;s.absarc(0,0,1.62,.34,PI-.34,false);s.absarc(0,0,1.62,PI+.34,2*PI-.34,false);s.closePath();mk(ex(s,-1.5+i*.335,-1.5+i*.335+.29,.02),steel(0x7d8b96),rot)}}
const cop=M(0xc8692b,.75,.3),RAD=1.42;for(let i=0;i<4;i++){const d=(i-1.5)*.21,r=RAD+.12,z=1.85;mk(tube([[r,d,0],[r,d,1.3],[r-.12,d,z],[r-.6,d*1.2,z+.06],[0,d*1.4+(d>0?.32:-.32),z+.08],[-r+.6,d*1.2,z+.06],[-r+.12,d,z],[-r,d,1.3],[-r,d,0],[-r,d,-1.3],[-r+.12,d,-z],[-r+.6,d*1.2,-z-.06],[0,d*1.4+(d>0?.32:-.32),-z-.08],[r-.6,d*1.2,-z-.06],[r-.12,d,-z],[r,d,-1.3],[r,d,0]],.085,160),cop,rot)}
const seg=[0,PI].map((a,i)=>mk(ex(arcP(.34,.62,a-PI/2+.1,a+PI/2-.1),2.85,3.75,.03),M(i?0xe0b04a:0xf0a060,.8,.28),rot));mk(cyl(.33,2.8,3.8).rotateX(PI/2),dark(),rot);
for(const s of[-1,1])mk(tube([[s*1.3,0,1.92],[s*1.05,0,2.3],[s*.6,0,2.7],[s*.5,0,2.95]],.075,30),cop,rot);
// brushes, wires, battery
for(const s of[-1,1]){mk(box(s<0?-1.15:.63,s<0?-.63:1.15,-.2,.2,3.05,3.55,.03),dark());mk(box(s<0?-1.4:1.1,s<0?-1.1:1.4,-3.7,.25,3.15,3.45,.03),steel(0xd9b26a))}
const bat=grp();bat.position.set(0,-3.05,5.2);mk(cyl(.62,-1.3,.75).rotateZ(PI/2),dark(),bat);mk(cyl(.62,.75,1.35).rotateZ(PI/2),M(YEL,.5,.35),bat);mk(cyl(.22,1.35,1.52).rotateZ(PI/2),steel(),bat); // + end points to -x
const WL=[[-1.25,-3.2,3.45],[-1.3,-3.35,3.9],[-2,-3.4,4.4],[-2.2,-3.2,5],[-1.52,-3.05,5.2]],WR=[[1.3,-3.05,5.2],[2.2,-3.2,5],[2,-3.4,4.4],[1.3,-3.35,3.9],[1.25,-3.2,3.45]];mk(tube(WL,.075,40),M(0xd8402f,.1,.5));mk(tube(WR,.075,40),M(0x2d3640,.1,.5));
// fan so the result is easy to see
const fan=grp(rot);for(let i=0;i<3;i++){const b=mk(ex(poly([[.15,-.16],[1.2,-.42],[2.1,-.3],[2.25,.1],[1.9,.42],[.9,.34],[.15,.16]]),-.035,.035,.01),M(YEL,.05,.45),grp(fan));b.parent.rotation.z=i*2*PI/3;b.rotation.x=.45}mk(cyl(.36,-.2,.25).rotateX(PI/2),red(),fan);fan.position.z=4.5;
// current as moving beads
const NB=26,beads=[...Array(NB)].map(()=>mk(new T.SphereGeometry(.14,14,10),new T.MeshBasicMaterial({color:0xffe25e}))),V=(...a)=>new T.Vector3(...a);
function path(a){const c=Math.cos(a),s=Math.sin(a),p=[],on=c>=0?1:-1,q=(r,z)=>V(-on*r*c,-on*r*s,z);p.push(V(-1.52,-3.05,5.2),V(-2.2,-3.2,5),V(-2,-3.4,4.4),V(-1.25,-3.2,3.3),V(-1.25,0,3.3),V(-.62,0,3.3),q(.5,2.95),q(1.3,1.95),q(1.68,1.5),q(1.68,-1.5),q(1.2,-1.95),q(-1.2,-1.95),q(-1.68,-1.5),q(-1.68,1.5),q(-1.3,1.95),q(-.5,2.95),V(.62,0,3.3),V(1.25,0,3.3),V(1.25,-3.2,3.3),V(2,-3.4,4.4),V(2.2,-3.2,5),V(1.3,-3.05,5.2));return p}
const along=(p,u)=>{const L=p.slice(1).map((q,i)=>q.distanceTo(p[i]));let d=u*L.reduce((a,b)=>a+b);for(let i=0;i<L.length;i++){if(d<=L[i])return p[i].clone().lerp(p[i+1],d/L[i]);d-=L[i]}return p.at(-1).clone()};
// angle: pause for the lesson, half turns, then full speed
const ANG=t=>t<3.6?-1.7*(3.6-t)**2:t<9.6?0:t<12.4?1.15*E(9.6,12.4,t):t<17.2?mix(1.15,PI+.6,E(12.6,16.8,t)):PI+.6+(t<20?3.6*(t-17.2)**2*.5+0:3.6*2.8**2*.5+10.08*(t-20));
start({title:'How an electric motor works',dur:24,
 cam:[[0,[8,5.4,24],[-4,1.2,0]],[2.6,[6,4.8,23.5],[-3.4,1,0]],[3.9,[7.5,5.4,18],[.2,-1.2,1]],[6.2,[7,5.2,17.6],[.2,-1.2,1]],[7.4,[4.8,5,18],[0,-1.7,1.6]],[9.4,[4.5,4.8,17.6],[0,-1.7,1.6]],[10.2,[3.2,3.6,15],[0,-.9,0]],[12.4,[3,3.4,14.6],[0,-.9,0]],[13.4,[3.6,2.7,10.6],[0,-.4,2.4]],[17,[3.3,2.6,10.4],[0,-.4,2.4]],[18.4,[7.5,5.2,18],[0,-.5,1]],[24,[9.5,5.8,20],[0,-.4,1]]],
 cap:[[2.9,6.2,'','A coil of wire can spin between two magnets'],[6.6,9.4,'1','Switch on: current flows through the coil'],[9.7,12.5,'2','The magnets push one side up and the other side down'],[12.9,17,'3','Every half turn, the split ring swaps the current'],[17.5,20.2,'4','So the push never changes direction, and it keeps spinning'],[20.7,99,'','Current, push, swap, spin. Done.']],
 update(t){const a=ANG(t);rot.rotation.z=a;fan.visible=true;const fo=1-E(2.9,3.6,t)*(1-E(17,17.8,t));fade(fan,Math.min(1,fo));const op=E(2.6,3.4,t);fade(can,1-op);lN.visible=lS.visible=op>.4;
  const on=E(6.7,7.1,t)*(1-E(17.6,18.3,t)),p=path(a),gap=Math.abs(Math.cos(a))<.1?0:1;beads.forEach((b,i)=>{b.position.copy(along(p,(i/NB+t*.075)%1));b.scale.setScalar(Math.max(.001,on*gap));b.visible=on*gap>.02});seg[0].material.emissive.setHex(0xff5a00);seg[0].material.emissiveIntensity=.25*E(12.6,13,t)*(1-E(17,17.6,t))},
 over(t){const A=i=>win(3.9+i*.3,6.2,t,.3),a=ANG(t);label([-2.55,1.2,2],-230,-190,'Magnet',A(0));label([1.4,.25,1.5],130,-330,'Coil',A(1));label([.2,-.55,3.6],-330,150,'Split ring',A(2));label([.9,-.1,3.5],390,60,'Brush',A(3));
  label([-.4,-2.6,5.6],-380,-30,'Battery',win(7.2,9.4,t));
  const f=win(9.8,12.5,t),x=1.6*Math.cos(a),y=1.6*Math.sin(a);arrow([x,y+.15,1.6],[x,y+1.5,1.6],f);arrow([-x,-y-.15,1.6],[-x,-y-1.5,1.6],f);label([x,y+1.4,1.6],250,-60,'Push',f);label([-x,-y-1.4,1.6],-280,30,'Push',f);
  const sw=win(14.0,15.4,t,.25);label([0,.62,3.4],-330,-230,'Swap!',sw)},
 events:[[0,'motor',3.2],[6.7,'click'],[6.9,'hum',2.6,80],[9.8,'slide',2.6],[10,'hum',2.6,90],[14.5,'click'],[17.2,'motorup',3.4],[20.4,'motor',3.6],[17.3,'hum',6.5,190],[20.7,'chime']]});
