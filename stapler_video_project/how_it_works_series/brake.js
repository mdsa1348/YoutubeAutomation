import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,win,poly,ex,box,rev,cyl,tube,spring,setSpring,fade,label,arrow,start} from './common.js';
// disc turns about z. Caliper sits on top and is cut at x=0. Lever and master cylinder (axis x) are cut at z=0.
floor(-4.2);const PI=Math.PI,FL=()=>M(HOT,.1,.35,{emissive:0x7a2f00,emissiveIntensity:.35});
// disc, hub, stand
const disc=grp(),discM=steel(0xc2cad0);{const s=new T.Shape;s.absarc(0,0,3.2,0,2*PI);const hole=(x,y,r)=>{const h=new T.Path;h.absarc(x,y,r,0,2*PI);s.holes.push(h)};
 hole(0,0,1.95);for(let i=0;i<24;i++){const a=i/24*2*PI;hole(2.3*Math.cos(a),2.3*Math.sin(a),.09);hole(2.62*Math.cos(a+.09),2.62*Math.sin(a+.09),.09);hole(2.93*Math.cos(a+.18),2.93*Math.sin(a+.18),.09)}
 mk(ex(s,-.08,.08),discM,disc);for(let i=0;i<6;i++){const b=mk(ex(poly([[.5,-.2],[2.02,-.14],[2.02,.14],[.5,.2]]),-.07,.07,.02),dark(),disc);b.rotation.z=i*PI/3}
 mk(cyl(.72,-.5,.5).rotateX(PI/2),red(),disc);for(let i=0;i<6;i++)mk(cyl(.07,.5,.58).rotateX(PI/2).translate(.5*Math.cos(i*PI/3),.5*Math.sin(i*PI/3),0),steel(),disc)}
mk(cyl(.24,-2.4,.8).rotateX(PI/2),steel(0x6f7d88));mk(box(-.45,.45,-4.2,.5,-2.5,-2.1,.05),dark());mk(box(-1.8,1.8,-4.2,-3.9,-3.3,-1.3,.05),dark());mk(box(-.45,.45,1.2,3.9,-2.5,-2.1,.05),dark());mk(box(-.45,.45,.4,1.3,-2.5,-2.1,0),dark());mk(box(-.4,.4,3.3,3.75,-2.3,-1.4,.03),dark());
// caliper: outline in [z,y], pushed along x
const alongX=(pts,x0,x1,b=0)=>{const g=ex(poly(pts.map(([z,y])=>[-z,y])),x0,x1,b);g.applyMatrix4(new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(0,1,0),new T.Vector3(1,0,0)));return g};
const CY=2.62,PR=.46,cutM=steel(0xb4bec6),back=red(),U=[[-1.6,2],[-.62,2],[-.62,3.4],[.62,3.4],[.62,2],[1.6,2],[1.6,4],[-1.6,4]];
mk(alongX(U,-1.4,-.55,.04),back);const cal=grp();mk(alongX(U,0,1.4,.04),red(),cal);
const layer=p=>mk(alongX(p,-.56,0),cutM);const CH=.13;
for(const s of[-1,1]){layer([[s*.62,2],[s*1.6,2],[s*1.6,CY-PR],[s*.62,CY-PR]]);layer([[s*1.45,CY-PR],[s*1.6,CY-PR],[s*1.6,3.55],[s*1.45,3.55]]);layer([[s*.62,CY+PR],[s*1.19,CY+PR],[s*1.19,3.55],[s*.62,3.55]]);layer([[s*.62,3.4],[0,3.4],[0,3.55],[s*.62,3.55]])
 layer([[s*1.6,3.81],[s*.13,3.81],[s*.13,4],[s*1.6,4]]);layer([[s*1.45,3.55],[s*1.6,3.55],[s*1.6,3.81],[s*1.45,3.81]])}
const fl=FL();mk(alongX([[-1.45,3.55],[1.45,3.55],[1.45,3.81],[-1.45,3.81]],-.5,-.01),fl);for(const s of[-1,1])mk(alongX([[s*1.19,CY-PR],[s*1.45,CY-PR],[s*1.45,3.56],[s*1.19,3.56]],-.5,-.01),fl);
mk(cyl(.13,3.78,4.3),fl);mk(rev([[.14,4],[.3,4],[.3,4.35],[.14,4.35]]),steel());
const side=[-1,1].map(s=>{const p=grp();mk(rev([[0,.54],[PR-.01,.54],[PR-.01,1.18],[0,1.18]]).rotateX(s*PI/2).translate(0,CY,0),steel(0xe3e8eb),p);const padB=mk(box(-.95,.95,2.12,3.1,.44,.54,.02).scale(1,1,s),steel(0x6f7d88),p),pad=mk(box(-.9,.9,2.16,3.06,.2,.44,.03).scale(1,1,s),M(YEL,.05,.8),p);
 const f=mk(cyl(PR-.02,0,1).rotateX(s*PI/2),fl);return{s,p,f}});
// master cylinder and lever
const MX=-6.6,MY=6.2,mc=grp();mc.position.set(MX,MY,0);const rx=g=>g.rotateZ(-PI/2);
const body=[[.42,-1.3],[.72,-1.3],[.72,1.5],[.13,1.5],[.13,1.3],[.42,1.3]];mk(rx(rev(body,'back')),cutM,mc);const mf=grp(mc);mk(rx(rev(body,'front')),dark(),mf);
const mp=grp(mc);mk(rx(rev([[0,-.35],[.4,-.35],[.4,-.12],[.34,-.12],[.34,0],[.4,0],[.4,.15],[0,.15]])),steel(0xe3e8eb),mp);mk(rx(cyl(.12,-1.9,-.3)),steel(),mp);
const mfl=mk(rx(cyl(.4,0,1)),fl,mc);mk(rx(rev([[.14,1.5],[.3,1.5],[.3,1.85],[.14,1.85]])),steel(),mc);mk(rx(cyl(.13,1.25,1.9)),fl,mc);
const ms=mk(spring(.3,.03,6).rotateZ(0),steel(0xf4f6f7),grp(mc));ms.parent.rotation.z=-PI/2;
mk(rx(cyl(.36,-1.1,5.2)).translate(-3.2,1.55,-.95),dark(),mc);mk(box(-.6,.5,.4,1.7,-1.1,-.5,.05),dark(),mc);
const lever=grp(mc);lever.position.set(-1.95,1.15,0);mk(cyl(.16,-.3,.3).rotateX(PI/2),steel(),lever);{const s=poly([[-.28,.2],[.22,.2],[.2,-1.3],[-.05,-2.4],[-.35,-3.6],[-.62,-3.6],[-.6,-2.4],[-.32,-1.2]]);mk(ex(s,-.16,.16,.06),red(),lever)}
mk(box(-2.3,-1.2,.95,1.45,-.55,-.2,.04),dark(),mc);
const HP=[[MX+1.8,MY,0],[-3.6,6.25,0],[-1.9,6.6,0],[-.6,6.4,0],[-.05,5.5,0],[0,4.3,0]],hc=new T.CatmullRomCurve3(HP.map(p=>new T.Vector3(...p)));const hose=grp();mk(tube(HP,.2),dark(),hose);mk(tube(HP,.12),fl);
const NB=12,beads=[...Array(NB)].map(()=>mk(new T.SphereGeometry(.15,16,12),M(0xfff0c2,0,.4,{emissive:0xffb35c,emissiveIntensity:.6})));
const pull=t=>E(6.6,8.2,t)*(1-E(17.6,18.6,t))+.0,touch=t=>pull(t);
const SPD=9,spin=t=>{const f=u=>{const d=Math.min(1,Math.max(0,(u-12.6)/3.2));return u<18.8?SPD*(1-d):SPD*E(18.8,20.6,u)};let a=0;const n=Math.ceil(t*60);for(let i=0;i<n;i++)a+=f(i/60)*(t/n);return a},cool=new T.Color(0xc2cad0);
start({title:'How a disc brake works',dur:22.5,
 cam:[[0,[5,7.4,31],[-5.4,4.1,0]],[2.6,[3,6.8,30],[-5,3.9,0]],[3.8,[3.6,5.6,23],[-2.6,2.1,0]],[6.1,[3.2,5.4,22.6],[-2.6,2.1,0]],[7,[-4,7.4,13],[-5.4,5.1,0]],[8.8,[-3.4,7.2,12.6],[-5,5,0]],[9.9,[8.6,5,5.2],[0,2.9,0]],[12.4,[8.2,4.6,4.2],[0,2.8,0]],[13.4,[7,5.2,10],[0,1.6,0]],[16.2,[6.4,5,10.2],[0,1.5,0]],[17.4,[8.6,4.6,4.4],[0,2.8,0]],[18.9,[8.6,4.6,4.8],[0,2.8,0]],[20.4,[5,6.4,24],[-2.8,2.3,0]],[22.5,[4.4,6.2,23.6],[-2.8,2.3,0]]],
 cap:[[2.9,6.1,'','The disc turns with the wheel, between two brake pads'],[6.4,8.9,'1','Pull the lever: a small piston pushes on the fluid'],[9.2,12.3,'2','The fluid pushes a bigger piston on each side'],[12.7,16.2,'3','The pads grip the disc, and friction turns speed into heat'],[17,18.9,'4','Let go: the pads move back and the disc spins free'],[20,99,'','Pull, push, grip. Done.']],
 update(t){const k=E(6.6,8.4,t)*.42+E(9.6,11.4,t)*.58,rel=E(17.4,18.4,t),p=k*(1-rel);
  disc.rotation.z=-spin(t);const lv=p*.38;lever.rotation.z=lv;const px=Math.tan(lv)*1.15;mp.position.x=-.45+px;mfl.position.x=-.3+px;mfl.scale.x=1.3-(-.3+px);setSpring(ms,-.3+px,1.28);
  const mv=.12*Math.min(1,p*1.0);for(const{s,p:g,f}of side){g.position.z=-s*mv;const z0=1.18-mv;f.position.set(0,CY,s*z0);f.scale.z=1.45-z0}
  const op=E(5.9,6.6,t)*(1-E(19.2,20,t));fade(mf,1-op);fade(cal,1-Math.max(E(8.6,9.4,t)*(1-E(19.2,20,t))*1,0));fade(hose,1-.72*op);
  const flow=win(6.6,11.5,t),d=p*1.2;beads.forEach((b,i)=>{const u=(i/NB+d)%1;b.position.copy(hc.getPointAt(u));b.scale.setScalar(Math.max(.001,flow*Math.min(1,Math.sin(u*PI)*4)));b.visible=flow>.02});
  const h=E(12.8,15.4,t)*(1-E(17,20,t));discM.color.copy(cool).lerp(new T.Color(0xff6a2a),h*.7);discM.emissive.setHex(0xff3a00);discM.emissiveIntensity=h*.45},
 over(t){const a=i=>win(3.8+i*.3,6.1,t,.3);label([-2.5,1,.1],-300,60,'Disc',a(0));label([1.2,3.2,1.6],290,-70,'Caliper',a(1));label([MX-2.3,MY-1.4,0],60,190,'Lever',a(2));label([-1.9,6.6,0],160,-90,'Brake fluid hose',a(3));
  const f=win(6.9,8.8,t);arrow([MX-3.6,MY-2.3,0],[MX-2.7,MY-2.3,0],f);label([MX+.1+mp.position.x,MY,.4],40,-230,'Small piston',f);
  const g=win(9.8,12.3,t);label([.4,CY-.1,.85],-330,230,'Big piston',g);label([0,2.95,-.32],-60,-330,'Pad',g);arrow([.2,CY,2.35],[.2,CY,1.75],g);arrow([.2,CY,-2.35],[.2,CY,-1.75],g);
  label([2.3,1.7,.08],330,-190,'Heat',win(14,16.2,t))},
 events:[[0,'whir',12.6],[6.7,'slide',1.4],[8.1,'click'],[11.2,'clunk'],[12.7,'screech',2.9],[15.8,'clunk'],[17.6,'click'],[18.8,'whir',3.7],[20,'chime']]});
