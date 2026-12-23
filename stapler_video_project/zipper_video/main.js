import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const W=1920,H=1080;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color(0xdfe6ea);S.fog=new T.Fog(0xdfe6ea,34,75);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const cam=new T.PerspectiveCamera(30,W/H,.1,200);
const sun=new T.DirectionalLight(0xfff4e6,2.6);sun.position.set(7,17,10);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);
Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:45});sun.shadow.bias=-.0004;sun.shadow.normalBias=.012;sun.shadow.radius=4;S.add(sun);
S.add(new T.HemisphereLight(0xffffff,0xb8c4cc,.5));
const M=(c,m=0,r=.5,o={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
// Zipper space: x = across, y = along (closed end is -y), z = up. Laid flat on the table.
const G=new T.Group;G.matrixAutoUpdate=false;G.matrix.makeBasis(new T.Vector3(0,0,1),new T.Vector3(1,0,0),new T.Vector3(0,1,0));S.add(G);
const mk=(g,m,p=G)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;p.add(x);return x};
const floor=mk(new T.PlaneGeometry(200,200),M(0xdbe3e8,0,.9),S);floor.rotation.x=-Math.PI/2;floor.position.y=-.55;floor.castShadow=false;
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},E=sm,mix=(a,b,k)=>a+(b-a)*k;
// ---- path of one row, by arc length l past the point where it closes. Length is preserved, so teeth never drift.
const EDGE=.42,TIP=.62,DL=.01,tab=[[0,0,0]];
const ang=l=>.5*sm(0,1.3,l)*(1-.88*sm(2.4,5.5,l));
for(let i=1;i<1600;i++){const[x,y]=tab[i-1],a=ang((i-.5)*DL);tab.push([x+Math.sin(a)*DL,y+Math.cos(a)*DL,ang(i*DL)])}
function row(l){if(l<=0)return[0,l,0];const f=l/DL,i=Math.min(tab.length-2,f|0),k=f-i,a=tab[i],b=tab[i+1];return a.map((v,j)=>mix(v,b[j],k))}
// point at distance off from the tape edge (+ towards the teeth); sd -1/+1 = row
const at=(sd,l,off)=>{const[x,y,a]=row(l);return[sd*(EDGE+x-off*Math.cos(a)),y+off*Math.sin(a),a]};
// ---- teeth
const P=.5,N=24,HT=.118,NX=.42;
function toothShape(sd,nib){const s=new T.Shape,X=v=>-sd*v,p=[];
 p.push([-.2,-HT]);
 if(nib)for(let i=0;i<=12;i++){const a=Math.PI-i/12*Math.PI;p.push([NX+.092*Math.cos(a),-HT+.088*Math.sin(a)])}
 for(let i=0;i<=5;i++){const a=-Math.PI/2+i/5*Math.PI/2;p.push([TIP-.07+.07*Math.cos(a),-HT+.07+.07*Math.sin(a)])}
 for(let i=0;i<=5;i++){const a=i/5*Math.PI/2;p.push([TIP-.07+.07*Math.cos(a),HT-.07+.07*Math.sin(a)])}
 if(nib)for(let i=0;i<=12;i++){const a=i/12*Math.PI;p.push([NX+.078*Math.cos(a),HT+.078*Math.sin(a)])}
 p.push([-.2,HT]);s.setFromPoints(p.map(([x,y])=>new T.Vector2(X(x),y)));return s}
const ex=(s,z0,z1,b=0)=>{const g=new T.ExtrudeGeometry(s,b?{depth:z1-z0-2*b,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,curveSegments:16}:{depth:z1-z0,bevelEnabled:false,curveSegments:16});g.translate(0,0,z0+(b||0));return g};
const steel=()=>M(0xffffff,.8,.3);
const lowM=steel(),topM=steel(),STEEL=new T.Color(0x9aa7b1),HOTA=new T.Color(0xff7a1a),HOTB=new T.Color(0x18a5b8);
const teeth=[-1,1].map(sd=>{const lo=new T.InstancedMesh(mergeGeometries([ex(toothShape(sd,true),-.09,.09),ex(toothShape(sd,false),-.21,-.07,.02)]),lowM,N),
  hi=new T.InstancedMesh(ex(toothShape(sd,false),.07,.21,.02),topM,N);
 for(const m of[lo,hi]){m.castShadow=m.receiveShadow=true;m.frustumCulled=false;for(let i=0;i<N;i++)m.setColorAt(i,STEEL);G.add(m)}
 return{sd,lo,hi,u:i=>(sd<0?-6:-5.75)+i*P}});
// ---- tapes
const cv=document.createElement('canvas');cv.width=2048;cv.height=512;{const c=cv.getContext('2d');c.fillStyle='#2f4661';c.fillRect(0,0,2048,512);
 for(let y=0;y<512;y+=8)for(let x=0;x<2048;x+=8){c.fillStyle=((x+y*((y>>5)%2?1:-1))/8&3)<2?'rgba(255,255,255,.035)':'rgba(0,0,0,.06)';c.fillRect(x,y,8,8)}
 c.fillStyle='#dfa94a';for(let x=0;x<2048;x+=32)c.fillRect(x,150,20,8)}
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;tex.wrapS=T.RepeatWrapping;
const U0=-6.7,U1=6.7,NU=240,OUT=-1.75,TZ=.028;
const tapes=[-1,1].map(sd=>{const n=(NU+1)*8,g=new T.BufferGeometry,uv=new Float32Array(n*2),ix=[];
 for(let i=0;i<=NU;i++)for(let k=0;k<8;k++){uv[(i*8+k)*2]=i/NU*2.5;uv[(i*8+k)*2+1]=[0,1,1,1,1,0,0,0][k];
  if(i<NU&&k%2==0){const a=i*8+k,b=a+1,c=a+8,d=a+9;ix.push(a,b,c,b,d,c)}}
 g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
 const m=mk(g,M(0xffffff,0,.9,{map:tex,side:T.DoubleSide}));m.frustumCulled=false;return{sd,g}});
const RIB=[[OUT,TZ],[0,TZ],[0,TZ],[0,-TZ],[0,-TZ],[OUT,-TZ],[OUT,-TZ],[OUT,TZ]];
// ---- end stops
const stopM=steel();stopM.color.set(0xaab4bc);
const rbox=(x0,x1,y0,y1,z0,z1)=>{const s=new T.Shape;s.setFromPoints([[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(p=>new T.Vector2(...p)));return ex(s,z0,z1,.03)};
mk(rbox(-.62,.62,-6.5,-6.17,-.22,.22),stopM);
const stops=[-1,1].map(sd=>({sd,m:mk(rbox(-.2,.2,-.17,.17,-.2,.2),stopM)}));
// ---- slider: every edge is taken from the row path, so the teeth really fit the channel
const sl=new T.Group;G.add(sl);const L0=-.95,L1=2.1;
const edge=(off,a=L0,b=L1,n=50)=>[...Array(n+1)].map((_,i)=>at(1,a+(b-a)*i/n,off));
const V=(x,y)=>new T.Vector2(x,y);
const oe=edge(-.42),topY=oe[50][1],topX=oe[50][0];
const outline=()=>{const s=new T.Shape;s.moveTo(-.55,L0-.2);s.lineTo(.55,L0-.2);s.quadraticCurveTo(oe[0][0],L0-.2,oe[0][0],L0+.1);
 for(const p of oe)if(p[1]>L0+.1)s.lineTo(p[0],p[1]);s.quadraticCurveTo(topX*.72,topY+.32,0,topY+.34);s.quadraticCurveTo(-topX*.72,topY+.32,-topX,topY);
 for(const p of oe.slice().reverse())if(p[1]>L0+.1)s.lineTo(-p[0],p[1]);s.quadraticCurveTo(-oe[0][0],L0-.2,-.55,L0-.2);return s};
const red=()=>M(0xd8402f,.05,.36),plateM=red(),bodyM=red();
const flange=sd=>{const a=edge(-.42),b=edge(-.25).reverse(),s=new T.Shape;s.setFromPoints([...a,...b].map(p=>V(sd*p[0],p[1])));return s};
mk(ex(outline(),-.42,-.25,.04),bodyM,sl);for(const d of[-1,1])mk(ex(flange(d),-.27,-.05),bodyM,sl);
const top=new T.Group;sl.add(top);
mk(ex(outline(),.25,.42,.04),plateM,top);for(const d of[-1,1])mk(ex(flange(d),.05,.27),plateM,top);
// wedge between the tooth tips
const wp=edge(TIP+.035,0,L1+.2,120).filter(p=>p[0]>.012&&p[1]<topY+.2);
{const s=new T.Shape;s.setFromPoints([V(0,wp[0][1]-.05),...wp.map(p=>V(p[0],p[1])),...wp.slice().reverse().map(p=>V(-p[0],p[1]))]);mk(ex(s,-.26,.245,.02),M(0xf2b632,.05,.42),sl)}
// loop and pull tab
const tabM=red();
{const c=new T.CatmullRomCurve3([[0,-.5,.36],[0,-.42,.68],[0,-.15,.86],[0,.35,.86],[0,.62,.68],[0,.7,.36]].map(p=>new T.Vector3(...p)));mk(new T.TubeGeometry(c,40,.1,14),plateM,top)}
const pull=new T.Group;pull.position.set(0,.1,.61);top.add(pull);
{const s=new T.Shape;s.moveTo(-.3,.12);s.lineTo(.3,.12);s.lineTo(.36,-.8);s.bezierCurveTo(.5,-1.1,.52,-1.6,.5,-2.1);s.quadraticCurveTo(.48,-2.5,0,-2.5);s.quadraticCurveTo(-.48,-2.5,-.5,-2.1);s.bezierCurveTo(-.52,-1.6,-.5,-1.1,-.36,-.8);s.closePath();
 const h=new T.Path;h.moveTo(-.17,-.06);h.lineTo(-.2,-.78);h.lineTo(.2,-.78);h.lineTo(.17,-.06);h.closePath();s.holes.push(h);
 const h2=new T.Path;h2.absellipse(0,-1.75,.24,.42,0,Math.PI*2,true);s.holes.push(h2);mk(ex(s,-.055,.055,.025),tabM,pull)}
function fade(mat,ms,o){const tr=o<.995;if(mat.transparent!==tr){mat.transparent=tr;mat.needsUpdate=true}mat.opacity=o;mat.depthWrite=!tr;for(const m of ms){m.visible=o>.015;m.castShadow=o>.6}}
const topMeshes=[];top.traverse(o=>o.isMesh&&topMeshes.push(o));
// ---- timing: slider position, camera, captions
const SK=[[0,-4.8],[.4,-4.8],[2.4,-3],[6.3,-3],[8,-1.3],[8.8,-1.3],[12.2,.5],[12.5,.5],[13.2,2.6],[18,2.6],[20.6,-1.2],[21.2,-1.2],[22.8,4.1],[99,4.1]];
const sAt=t=>{let i=0;while(t>SK[i+1][0])i++;return mix(SK[i][1],SK[i+1][1],sm(SK[i][0],SK[i+1][0],t))};
const K=[[0,[6.5,11,15.5],[.2,.1,-.1]],[2.6,[4.8,11,15],[.1,0,0]],
[3.6,[-.5,11.5,12],[-1.2,-.1,.3]],[6.1,[-.2,11.2,11.6],[-1.2,-.1,.3]],
[7,[2.6,7.6,8.4],[-.9,0,.3]],[7.8,[2.4,7.3,8],[-.4,0,.3]],
[8.7,[.6,6.6,2.7],[.55,0,.18]],[12.2,[.55,6.2,2.4],[.4,0,.16]],
[13.3,[.3,3.2,1.25],[.2,0,.13]],[15.6,[.25,2.95,1.1],[.2,0,.12]],
[16.2,[.15,6.2,2.9],[.15,0,.28]],[17.6,[.15,6,2.8],[.15,0,.28]],
[18.6,[1.7,8.2,4],[1.6,0,.3]],[20.6,[1.2,8,3.9],[1,0,.3]],
[21.9,[6,10,13],[.5,0,.5]],[24.5,[5.4,9.8,12.5],[.5,0,.5]]];
function camAt(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1];let k=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));if(i%2)k=k*k*(3-2*k);
 const l=(p,q)=>p.map((v,j)=>mix(v,q[j],k));cam.position.set(...l(a[1],b[1]));cam.lookAt(...l(a[2],b[2]));cam.updateMatrixWorld()}
const CAP=[[2.9,6.1,'','Two rows of teeth sit offset, so each tooth faces a gap'],[6.5,8.4,'1','Pull the tab: the slider squeezes the rows together'],
[8.7,12.4,'2','The bend fans the teeth open, so each one slips into a gap'],[13.4,15.7,'3','Each bump locks into the hollow of the next tooth'],
[16.0,17.8,'4','Pull sideways: the bumps hold tight'],[18.2,20.8,'5','Slide back: the wedge pushes the rows apart'],[21.7,99,'','Guide, hook, lock. Done.']];
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const c=out.getContext('2d');
const FONT='"Inter Display",Inter,"Segoe UI",Arial,sans-serif';
function pill(x,y,w,h,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,h/2);c.fill()}
const proj=v=>{const p=new T.Vector3(...v).applyMatrix4(G.matrix).project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H]};
function label(v,dx,dy,txt,a){if(a<=0)return;const[x,y]=proj(v);
 c.globalAlpha=a;c.font=`600 34px ${FONT}`;const w=c.measureText(txt).width+44,X=x+dx,Y=y+dy;
 c.strokeStyle='#1d2830';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.stroke();
 pill(X-w/2,Y-29,w,58,'#1d2830');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,X,Y+2);c.globalAlpha=1}
function arrow(a,b,o){if(o<=0)return;const[x,y]=proj(a),[X,Y]=proj(b),q=Math.atan2(Y-y,X-x);c.globalAlpha=o;c.strokeStyle=c.fillStyle='#ffffff';c.lineWidth=18;c.lineCap='round';
 c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.save();c.translate(X,Y);c.rotate(q);c.beginPath();c.moveTo(44,0);c.lineTo(-8,-32);c.lineTo(-8,32);c.closePath();c.fill();c.restore();c.globalAlpha=1}
const m4=new T.Matrix4,col=new T.Color;
window.draw=t=>{
 const s=sAt(t),tugK=E(16.1,16.5,t)*(1-E(17.5,17.8,t)),tug=tugK*(.007+.004*Math.sin(t*22));
 const hot=E(8.2,8.8,t)*(1-E(17.8,18.4,t));
 for(const{sd,lo,hi,u}of teeth)for(let i=0;i<N;i++){const[x,y,a]=at(sd,u(i)-s,0);m4.makeRotationZ(-sd*a).setPosition(x+sd*tug,y+s,0);lo.setMatrixAt(i,m4);hi.setMatrixAt(i,m4);
  if(i==12){col.copy(STEEL).lerp(sd<0?HOTA:HOTB,hot);lo.setColorAt(i,col);hi.setColorAt(i,col)}}
 for(const{lo,hi}of teeth)for(const m of[lo,hi]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
 for(const{sd,g}of tapes){const p=g.attributes.position;for(let i=0;i<=NU;i++){const l=mix(U0,U1,i/NU)-s;RIB.forEach(([o,z],k)=>{const q=at(sd,l,o);p.setXYZ(i*8+k,q[0]+sd*tug,q[1]+s,z)})}p.needsUpdate=true;g.computeVertexNormals()}
 for(const{sd,m}of stops){const[x,y,a]=at(sd,6.2-s,0);m.position.set(x,y+s,0);m.rotation.z=-sd*a}
 sl.position.y=s;
 const UP=-(Math.PI-.42);let f=mix(.08,UP,E(0,.5,t));f=mix(f,-.4,E(17.3,18,t));f=mix(f,UP,E(20.6,21.2,t));f=mix(f,-Math.PI*1.0-.02,E(22.9,23.5,t));pull.rotation.x=f;
 const po=1-.93*Math.max(E(7.7,8.5,t)*(1-E(12.4,13,t)),E(17.8,18.5,t)*(1-E(20.7,21.2,t)));fade(plateM,topMeshes.filter(m=>m.material===plateM),po);fade(tabM,topMeshes.filter(m=>m.material===tabM),po);
 fade(topM,teeth.map(q=>q.hi),1-E(8.0,8.7,t)*(1-E(17.8,18.4,t)));
 camAt(t);S.updateMatrixWorld(true);R.render(S,cam);
 c.globalAlpha=1;c.drawImage(R.domElement,0,0);
 {const a=E(.2,.7,t)*(1-E(2.3,2.7,t));if(a>0){c.globalAlpha=a;c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='alphabetic';c.font=`700 104px ${FONT}`;c.fillText('How a zipper works',110,190);c.globalAlpha=1}}
 const la=i=>E(3.6+i*.3,3.9+i*.3,t)*(1-E(5.8,6.1,t));
 {const q=at(-1,3.5,.4);label([q[0],q[1]+s,.2],120,-190,'Teeth',la(0))}label([-.9,-3.3+.9,.42],-60,-250,'Slider',la(1));
 label([.1,-1.1,1.4],210,60,'Pull tab',la(2));label([1.5,-4.6,.03],-120,130,'Tape',la(3));
 {const a=E(8.9,9.2,t)*(1-E(10.5,10.8,t)),A=at(-1,-s,NX),B=at(1,.25-s,NX);
  label([A[0]-Math.sin(A[2])*.15,A[1]+s+Math.cos(A[2])*.15,.09],-190,-240,'Bump',a);label([B[0]-Math.sin(B[2])*.08,B[1]+s-Math.cos(B[2])*.08,.09],-260,190,'Hollow',a)}
 label([0,s+1.75,.25],330,-190,'Wedge',E(18.6,18.9,t)*(1-E(20.3,20.6,t)));
 for(const d of[-1,1])for(const y of[-.9,1.1])arrow([d*.95,y,.03],[d*(1.3+.05*Math.sin(t*9)),y,.03],tugK);
 for(const[a,b,n,txt]of CAP){const o=E(a,a+.3,t)*(1-E(b-.25,b,t));if(o<=0)continue;c.globalAlpha=o;c.font=`600 48px ${FONT}`;const tw=c.measureText(txt).width,e=n?84:0,w=tw+e+80,x=(W-w)/2,y=930;
  pill(x,y,w,92,'#ffffff');if(n){c.fillStyle='#d8402f';c.beginPath();c.arc(x+54,y+46,32,0,7);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 40px ${FONT}`;c.fillText(n,x+54,y+48);c.font=`600 48px ${FONT}`}
  c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x+40+e,y+49);c.globalAlpha=1}
};
window.grab=t=>{draw(t);return out.toDataURL('image/jpeg',.92)};
document.fonts.load('600 48px "Inter Display"').finally(()=>window.ready=1);
