// Shared studio, camera, captions, labels and cut-away helpers for every "How a ... works" video
import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export {T};
const W=1920,H=1080;
export const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
export const S=new T.Scene();S.background=new T.Color(0xdfe6ea);S.fog=new T.Fog(0xdfe6ea,40,90);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const cam=new T.PerspectiveCamera(30,W/H,.1,200);
const sun=new T.DirectionalLight(0xfff4e6,2.6);sun.position.set(8,17,12);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);
Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:1,far:50});sun.shadow.bias=-.0004;sun.shadow.normalBias=.02;sun.shadow.radius=4;S.add(sun);
S.add(new T.HemisphereLight(0xffffff,0xb8c4cc,.5));
export const M=(c,m=0,r=.5,o={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,side:T.DoubleSide,...o});
export const steel=(c=0x9aa7b1)=>M(c,.8,.32),red=()=>M(0xd8402f,.05,.36),dark=()=>M(0x2d3640,.2,.5),HOT=0xff7a1a,YEL=0xf2b632,BLU=0x4f9fd8;
export const mk=(g,m,p=S)=>{const x=new T.Mesh(g,m);x.castShadow=x.receiveShadow=true;p.add(x);return x};
export const grp=(p=S)=>{const g=new T.Group;p.add(g);return g};
export function floor(y){const f=mk(new T.PlaneGeometry(200,200),M(0xdbe3e8,0,.9));f.rotation.x=-Math.PI/2;f.position.y=y;f.castShadow=false}
export const E=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k,win=(a,b,t,f=.35)=>E(a,a+f,t)*(1-E(b-f,b,t));
export const poly=p=>{const s=new T.Shape;s.setFromPoints(p.map(q=>new T.Vector2(...q)));return s};
// plate in the x-y plane from z0 to z1, optional holes (lists of points) and rounded edge
export const ex=(s,z0,z1,b=0)=>{const g=new T.ExtrudeGeometry(s,b?{depth:z1-z0-2*b,bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:3,curveSegments:32}:{depth:z1-z0,bevelEnabled:false,curveSegments:32});g.translate(0,0,z0+b);return g};
export const box=(x0,x1,y0,y1,z0,z1,b=.03)=>ex(poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]),z0,z1,b);
// solid ring from a closed outline [radius, y]. part: 'back' (z<0, with cut faces), 'front' (z>0) or 'all'
export function rev(pts,part='all'){const a=part==='back'?Math.PI/2:part==='front'?-Math.PI/2:0,len=part==='all'?Math.PI*2:Math.PI,g=[];
 pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];if(p[0]<1e-6&&q[0]<1e-6)return;g.push(new T.LatheGeometry([new T.Vector2(...p),new T.Vector2(...q)],part==='all'?64:40,a,len).toNonIndexed())});
 if(part==='back')for(const s of[1,-1])g.push(new T.ShapeGeometry(poly(pts.map(p=>[p[0]*s,p[1]]))).toNonIndexed());
 for(const x of g)for(const k of Object.keys(x.attributes))if(!['position','normal','uv'].includes(k))x.deleteAttribute(k);return mergeGeometries(g)}
export const cyl=(r,y0,y1,r2=r)=>rev([[0,y0],[r,y0],[r2,y1],[0,y1]]);
export const tube=(pts,r,n=80)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),n,r,14);
export const spring=(r,w,turns)=>{const p=[];for(let i=0;i<=turns*16;i++){const a=i/16*2*Math.PI;p.push(new T.Vector3(r*Math.cos(a),i/(turns*16),r*Math.sin(a)))}return new T.TubeGeometry(new T.CatmullRomCurve3(p),turns*24,w,8)};
// spring drawn at its true length without squashing the wire
export function setSpring(m,y0,y1){const a=m.geometry.attributes.position,o=m.userData.o||=a.array.slice(),n=m.geometry.attributes.normal,rs=m.geometry.parameters.radialSegments+1,ts=m.geometry.parameters.tubularSegments,L=y1-y0,P=m.geometry.parameters.path;m.userData.c||=[...Array(ts+1)].map((_,i)=>P.getPointAt(i/ts).y);
 for(let i=0;i<=ts;i++)for(let j=0;j<rs;j++){const k=i*rs+j,c=m.userData.c[i];a.array[k*3+1]=y0+c*L+(o[k*3+1]-c)}a.needsUpdate=true;m.frustumCulled=false}
export function fade(o,k){o.traverse(x=>{if(!x.isMesh)return;const m=x.material,b=m.userData.base??=m.opacity,v=b*k,tr=v<.995;if(m.transparent!==tr){m.transparent=tr;m.needsUpdate=true}m.opacity=v;m.depthWrite=!tr;x.visible=v>.015;x.castShadow=v>.6})}
// ---- text layer
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const c=out.getContext('2d');
const FONT='"Inter Display",Inter,"Segoe UI",Arial,sans-serif';
const pill=(x,y,w,h,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,h/2);c.fill()};
const pr=v=>{const p=(v.isVector3?v.clone():new T.Vector3(...v)).project(cam);return[(p.x+1)/2*W,(1-p.y)/2*H]};
export function label(v,dx,dy,txt,a){if(a<=0)return;const[x,y]=pr(v);c.globalAlpha=a;c.font=`600 34px ${FONT}`;const w=c.measureText(txt).width+44,X=x+dx,Y=y+dy;
 c.strokeStyle='#1d2830';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.stroke();
 pill(X-w/2,Y-29,w,58,'#1d2830');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,X,Y+2);c.globalAlpha=1}
export function arrow(a,b,o,col='#ff7a1a',w=16){if(o<=0)return;const[x,y]=pr(a),[X,Y]=pr(b),q=Math.atan2(Y-y,X-x);c.globalAlpha=o;c.lineCap='round';
 for(const[cc,g]of[['#ffffff',8],[col,0]]){c.strokeStyle=c.fillStyle=cc;c.lineWidth=w+g;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.save();c.translate(X,Y);c.rotate(q);c.beginPath();c.moveTo(w*2.4+g,0);c.lineTo(-w*.4-g/2,-w*1.7-g*.8);c.lineTo(-w*.4-g/2,w*1.7+g*.8);c.closePath();c.fill();c.restore()}c.globalAlpha=1}
export function dash(a,b,o){if(o<=0)return;const p=pr(a),q=pr(b);c.globalAlpha=o;c.setLineDash([22,14]);c.lineCap='butt';for(const[cc,w]of[['#ffffff',10],['#d8402f',5]]){c.strokeStyle=cc;c.lineWidth=w;c.beginPath();c.moveTo(...p);c.lineTo(...q);c.stroke()}c.setLineDash([]);c.globalAlpha=1}
export function start(V){
 const K=V.cam;const camAt=t=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],k=E(a[0],b[0],t),l=(p,q)=>p.map((v,j)=>mix(v,q[j],k)),d=Math.sin(t*.5)*.12;const p=l(a[1],b[1]);cam.position.set(p[0]+d,p[1]+d*.5,p[2]);cam.lookAt(...l(a[2],b[2]));if(V.auto){const q=1-E(2.3,3.4,t);cam.setViewOffset(W,H,-330*q,mix(45,-85,q),W,H)}cam.updateMatrixWorld()};
 window.DUR=V.dur;window.EVENTS=V.events||[];
 window.grab=t=>{V.update(t);camAt(t);S.updateMatrixWorld(true);R.render(S,cam);c.globalAlpha=1;c.drawImage(R.domElement,0,0);
  const a=E(.2,.7,t)*(1-E(2.3,2.7,t));if(a>0){c.globalAlpha=a;c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='alphabetic';c.font=`700 104px ${FONT}`;c.fillText(V.title,110,190);c.globalAlpha=1}
  if(V.over)V.over(t);
  for(const[a,b,n,txt]of V.cap){const o=E(a,a+.3,t)*(1-E(b-.25,b,t));if(o<=0)continue;c.globalAlpha=o;c.font=`600 48px ${FONT}`;const tw=c.measureText(txt).width,e=n?84:0,w=tw+e+80,x=(W-w)/2,y=930;
   pill(x,y,w,92,'#ffffff');if(n){c.fillStyle='#d8402f';c.beginPath();c.arc(x+54,y+46,32,0,7);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 40px ${FONT}`;c.fillText(n,x+54,y+48);c.font=`600 48px ${FONT}`}
   c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x+40+e,y+49);c.globalAlpha=1}
  return out.toDataURL('image/jpeg',.92)};
 document.fonts.load('600 48px "Inter Display"').finally(()=>window.ready=1)}
