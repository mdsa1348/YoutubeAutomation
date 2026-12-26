import {T,S,M,steel,red,HOT,YEL,BLU,mk,grp,floor,E,mix,win,poly,ex,box,rev,cyl,spring,setSpring,fade,label,dash,arrow,start} from './common.js';
// x = along the key, y = up, z = towards the viewer. The lock is cut at z = 0. Shear line at y = 1.2.
floor(-2.35);
const N=5,PX=i=>1.2+i*1.2,CUT=[.02,-.26,.14,-.12,-.3],LEN=CUT.map(h=>1.2-h),LOW=-.36,DRV=1.05,TOP=3.95,LX=7.2;
const alongX=(pts,x0,x1)=>{const g=ex(poly(pts),x0,x1);g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(0,1,0),new T.Vector3(1,0,0)));return g}; // outline given as [-z, y]
const arc=(r,a,b,n=30)=>[...Array(n+1)].map((_,i)=>{const q=mix(a,b,i/n);return[r*Math.cos(q),r*Math.sin(q)]});
const half=u=>{const a=Math.acos(u/2),b=Math.acos(u/1.235);return[[u,4.2],[.95,4.2],...arc(2,Math.acos(.95/2),-a),...arc(1.235,-b,b)]};
const back=steel(0xa7b2bb),wall=steel(0xc3ccd3);
mk(alongX(half(.32),0,LX),back);
for(let i=0;i<=N;i++)mk(box(i?PX(i-1)+.29:0,i<N?PX(i)-.29:LX,1.235,TOP,-.33,0,0),wall);mk(box(0,LX,TOP,4.2,-.33,0,0),wall);mk(box(0,LX,-1.98,-1.235,-.33,0,0),wall);
const front=grp();const fm=red();{const g=mk(alongX(half(0).map(p=>[-p[0],p[1]]),0,LX),fm,front)}
// plug: turns with the key
const plug=grp(),pm=M(0xe0b04a,.75,.32),pw=M(0xf0c868,.6,.36);
{const a=Math.acos(.32/1.2);mk(alongX(arc(1.2,a,-a),0,LX),pm,plug)}
const rects=(z0,z1,key)=>{const y0=key?.26:LOW,Y=1.165;for(let i=0;i<=N;i++)mk(box(i?PX(i-1)+.29:0,i<N?PX(i)-.29:LX,y0,Y,z0,z1,0),pw,plug);mk(box(0,LX,-Y,key?-.8:LOW,z0,z1,0),pw,plug)};rects(-.33,-.14,false);rects(-.14,0,true);
const pf=grp(plug);mk(alongX([...arc(1.2,Math.PI/2,-Math.PI/2),[0,-.8],[.14,-.8],[.14,.26],[0,.26]].map(p=>[-p[0],p[1]]),0,LX),M(0xe0b04a,.75,.32),pf);
mk(rev([[1.2,-.02],[1.55,-.02],[1.55,.16],[1.2,.16]]).rotateZ(Math.PI/2),pm);
// pins and springs
const pins=[...Array(N)].map((_,i)=>{const L=LEN[i],km=M(HOT,.3,.35),k=mk(rev([[0,0],[.25,.27],[.25,L-.03],[.22,L],[0,L]]),km,plug),d=mk(rev([[0,0],[.22,0],[.25,.04],[.25,DRV-.04],[.2,DRV],[0,DRV]]),M(0x3f6f9e,.55,.35)),s=mk(spring(.19,.03,8),steel(0xdfe6ea));k.position.x=d.position.x=s.position.x=PX(i);return{k,d,s}});
// key
const kp=x=>{let y=.24;CUT.forEach((h,i)=>y=Math.min(y,h+Math.max(0,Math.abs(x-PX(i))-.09)));return Math.min(y,6.95-x-.62)};
const key=grp(plug);{const s=new T.Shape;s.moveTo(-.25,-.74);for(let x=6.95;x>6.7;x-=.25)s.lineTo(x-.05,-.74);s.lineTo(6.95,-.62);for(let x=6.95;x>=0;x-=.03)s.lineTo(x,kp(x));s.lineTo(-.25,.24);s.closePath();
 mk(ex(s,-.115,.115,.012),steel(0xc9d1d7),key);const b=new T.Shape;b.absellipse(-2,-.25,1.8,1.5,0,Math.PI*2);const h=new T.Path;h.absellipse(-2.9,-.25,.34,.34,0,Math.PI*2);b.holes.push(h);mk(ex(b,-.2,.2,.08),M(0x2d3640,.1,.45),key)}
// bolt moved by a pin in a slot
const crank=mk(rev([[0,LX],[.35,LX],[.35,LX+.3],[0,LX+.3]]).rotateZ(-Math.PI/2),steel(),plug);
mk(ex(poly([[-.3,.3],[.3,.3],[.26,-1.25],[-.26,-1.25]]),0,.16,.03).rotateY(Math.PI/2).translate(LX+.3,0,0),steel(0x7d8b96),plug);
mk(cyl(.15,0,.55).rotateZ(-Math.PI/2).translate(LX+.4,-1,0),M(HOT,.3,.35),plug);
const bolt=grp();{const s=poly([[-1.1,-1.7],[4.3,-1.7],[4.3,-.3],[1.2,-.3],[1.2,.35],[-1.1,.35]].map(([z,y])=>[-z,y])),h=new T.Path;h.setFromPoints([[-.18,-1.4],[.18,-1.4],[.18,.15],[-.18,.15]].map(p=>new T.Vector2(...p)));s.holes.push(h);
 const g=ex(s,LX+.56,LX+.95,.04);g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(0,1,0),new T.Vector3(1,0,0)));mk(g,steel(0x8fa0ad),bolt)}
for(const[a,b]of[[-2.35,-1.76],[-.24,.5]])mk(box(LX+.35,LX+1.2,a,b,3.62,4.6,.03),M(0x8a5a3b,0,.7));mk(box(LX+.2,LX+.35,-2.35,.5,3.62,4.6,.02),M(0x8a5a3b,0,.7));
const KEY=t=>mix(-9.5,0,E(6.4,9.6,t)),TURN=t=>Math.PI/2*E(13,15.2,t);
start({title:'How a lock works',dur:23,
 cam:[[0,[-10,7,23],[.6,2.2,0]],[2.6,[-5,6,22.5],[1.4,2,0]],[3.7,[3.2,3,16],[3.4,1,0]],[6.2,[3,2.8,15.6],[3.2,1,0]],[7.2,[1,3,17],[1.8,.9,0]],[9.6,[2.6,2.4,13],[3.2,.9,0]],[10.6,[3.6,1.9,8.6],[3.6,1.15,0]],[12.7,[3.8,1.9,8.2],[3.7,1.15,0]],[13.8,[-1.5,4,13.5],[2.8,.7,0]],[15.2,[-1,4,13],[3,.7,0]],[16.4,[20,5.4,7.5],[6.4,-.1,1.5]],[18.8,[19.5,5.2,7],[6.5,-.1,1.5]],[20.4,[-8,6.3,19],[2.4,.4,0]],[23,[-7.5,6,18.4],[2.4,.4,0]]],
 cap:[[2.9,6.1,'','Springs push the pins down, and the pins block the plug'],[6.4,9.7,'1','The key slides in, and its cuts lift every pin'],[10,12.8,'2','Now every pair of pins splits exactly at the shear line'],[13,15.6,'3','Nothing blocks the plug, so the key can turn'],[16.2,18.9,'4','The turning plug pulls the bolt out of the door frame'],[20.2,99,'','Lift, line up, turn. Done.']],
 update(t){const d=KEY(t),a=t<17?TURN(t):Math.PI/2*E(13,15.2,t);let th=TURN(t)*(t<15.8?1:1);
  th=Math.PI/2*(E(13,15.2,t)-E(15.7,16.3,t)+E(16.8,18.2,t)-0);key.position.x=d;plug.rotation.x=th;bolt.position.z=-Math.sin(th);
  pins.forEach(({k,d:dr,s},i)=>{const y=Math.max(LOW,PX(i)-d>-.2?kp(PX(i)-d):LOW),top=y+LEN[i];k.position.y=y;const b=th>0?1.2:top;dr.position.y=b;setSpring(s,b+DRV,TOP)});
  const f=1-E(2.7,3.5,t)*(1-E(19.3,20.2,t));fade(front,f);fade(pf,f)},
 over(t){const a=i=>win(3.7+i*.3,6.1,t,.3);label([6.6,.7,.0],150,190,'Plug',a(0));label([PX(1),.2,.25],-250,230,'Key pins',a(1));label([PX(1),1.75,.25],-330,-60,'Driver pins',a(2));label([PX(3),3.2,.2],240,-130,'Springs',a(3));
  const q=win(10.3,12.8,t);dash([-.3,1.2,.3],[7.5,1.2,.3],q);label([.75,1.2,.3],60,-190,'Shear line',q);label([LX+.95,-1,3],-60,-230,'Bolt',win(16.5,18.9,t));label([LX+.95,-Math.cos(plug.rotation.x),-Math.sin(plug.rotation.x)],250,-190,'Turning pin',win(16.7,18.9,t))},
 events:[[6.5,'slide',2.6],...[0,1,2,3,4].flatMap(i=>[0,1,2,3,4].slice(0,5-i).map(j=>[6.9+i*.3+j*.42,'tick'])),[9.55,'click'],[13.1,'gear',1.9],[15.1,'clunk'],[16.9,'slide',1.2],[18.15,'clunk'],[20.4,'chime']]});
