import * as T from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const W=1920,H=1080,DUR=18.5;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene();S.background=new T.Color(0xdfe6ea);S.fog=new T.Fog(0xdfe6ea,34,75);
S.environment=new T.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
const cam=new T.PerspectiveCamera(30,W/H,.1,200);
const sun=new T.DirectionalLight(0xfff4e6,2.6);sun.position.set(7,17,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-12,right:14,top:12,bottom:-12,near:1,far:45});sun.shadow.bias=-.0004;sun.shadow.normalBias=.025;sun.shadow.radius=5;S.add(sun);
S.add(new T.HemisphereLight(0xffffff,0xb8c4cc,.5));
const M=(c,m=0,r=.5,o={})=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,...o});
const mk=(g,m,p,cs=true)=>{const x=new T.Mesh(g,m);x.castShadow=cs;x.receiveShadow=true;p&&p.add(x);return x};
const floor=mk(new T.PlaneGeometry(200,200),M(0xdbe3e8,0,.9),S,false);floor.rotation.x=-Math.PI/2;
// ---- loft: closed polygon sections [ [z,y]... ] at each x
function loft(secs){const n=secs[0].p.length,pos=[],idx=[];
 for(const s of secs)for(const[z,y]of s.p)pos.push(s.x,y,z);
 for(let i=0;i<secs.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n,c=a+n,d=b+n;idx.push(a,b,c,b,d,c)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);
 g=crease(g);
 const caps=[];for(const[e,sg]of[[secs[0],-1],[secs[secs.length-1],1]]){
  const sh=e.p.map(([z,y])=>new T.Vector2(z,y)),f=T.ShapeUtils.triangulateShape(sh,[]);
  for(const t of f){const [a,b,c]=t.map(i=>sh[i]);const cr=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
   // normal of (z,y) ccw triangle points to -x
   const o=(cr>0?-1:1)===sg?[a,b,c]:[a,c,b];for(const v of o)caps.push([e.x,v.y,v.x,sg])}}
 const P=[...g.attributes.position.array],N=[...g.attributes.normal.array];
 for(const c of caps){P.push(c[0],c[1],c[2]);N.push(c[3],0,0)}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('normal',new T.Float32BufferAttribute(N,3));return o}
function crease(g,ang=.7){g=g.toNonIndexed();const p=g.attributes.position,n=p.count,fn=[],map={};const a=new T.Vector3,b=new T.Vector3,c=new T.Vector3;
 for(let i=0;i<n;i+=3){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);c.fromBufferAttribute(p,i+2);const v=b.sub(a).cross(c.sub(a)).clone();fn.push(v);
  for(let k=0;k<3;k++){const q=`${p.getX(i+k).toFixed(4)},${p.getY(i+k).toFixed(4)},${p.getZ(i+k).toFixed(4)}`;(map[q]=map[q]||[]).push(i/3)}}
 const N=new Float32Array(n*3),u=fn.map(v=>v.clone().normalize());
 for(let i=0;i<n;i++){const f=i/3|0,q=`${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`,s=new T.Vector3;
  for(const k of map[q])if(u[k].dot(u[f])>Math.cos(ang))s.add(fn[k]);s.normalize();N.set([s.x,s.y,s.z],i*3)}
 g.setAttribute('normal',new T.BufferAttribute(N,3));return g}
// rounded rect, orientation so that loft faces outward
function rr(w,y0,y1,r){const o=[],h=[[w-r,y1-r,0],[-w+r,y1-r,1],[-w+r,y0+r,2],[w-r,y0+r,3]];
 for(const[z,y,q]of h)for(let i=0;i<=6;i++){const a=(q+i/6)*Math.PI/2;o.push([z+r*Math.cos(a),y+r*Math.sin(a)])}return o}
const box=(x0,x1,y0,y1,z0,z1)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);return g};
// ---- materials
const red=()=>M(0xd8402f,.05,.38,{side:T.DoubleSide}),dark=()=>M(0x2d3640,.1,.5,{side:T.DoubleSide}),steel=(c=0xb9c2c9)=>M(c,.85,.32,{side:T.DoubleSide});
const HOT=0xff7a1a,CUT=4.95,AT=.76,PT=.2,HX=-6,HY=AT+PT+.75;
const near=[],front=[];const reg=(l,m)=>{l.push(m);return m};
// ---- base
const base=new T.Group;S.add(base);
const bs=(x,w,y1)=>({x,p:rr(w,.06,y1,.16)});
const sec=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;sec.push(bs(-7.3+.7*(1-Math.sin(a)),.75+.65*Math.sin(a)*1,.5))}
sec.reverse();const back=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;back.push(bs(-7.3+.7*(1-Math.cos(a)),.75+.65*Math.sin(a),.5))}
back.push(bs(CUT,1.4,.5));mk(loft(back),dark(),base);
const nose=[bs(CUT,1.4,.5),bs(5.7,1.4,.5)];for(let i=1;i<=8;i++){const a=i/8*Math.PI/2;nose.push(bs(5.7+.8*Math.sin(a),.6+.8*Math.cos(a),.5-.1*(1-Math.cos(a))))}
reg(front,mk(loft(nose),dark(),base));
mk(box(-6.5,CUT,0,.08,-1.25,1.25),M(0x15191d,0,.9),base);reg(front,mk(box(CUT,5.8,0,.08,-1.25,1.25),M(0x15191d,0,.9),base));
// anvil profile with two curved grooves
const GD=.09,ap=(()=>{const o=[[1.05,.5],[1.05,AT],[.69,AT]];
 for(let i=1;i<=6;i++){const a=i/6*Math.PI/2;o.push([.69-.12*(1-Math.cos(a)),AT-GD*Math.sin(a)])}
 for(let i=0;i<=6;i++){const a=i/6*Math.PI/2;o.push([.17-.12*Math.sin(a),AT-GD*Math.cos(a)])}
 return [...o,...o.slice().reverse().map(([z,y])=>[-z,y])]})();
const anM=()=>steel(0xd2d9de);
mk(loft([{x:4.45,p:ap},{x:CUT,p:ap}]),anM(),base);reg(front,mk(loft([{x:CUT,p:ap},{x:5.45,p:ap}]),anM(),base));
for(const z of[-.95,.95]){const g=box(-6.5,-5.4,.45,HY+.35,z-.05,z+.05);mk(g,steel(0x8c969e),base)}
{const g=new T.CylinderGeometry(.17,.17,2.5,24);g.rotateX(Math.PI/2);g.translate(HX,HY,0);mk(g,steel(),base)}
const ribbon=mk(new T.BufferGeometry,steel(0x9fb0bb),base);
// ---- magazine (origin at hinge)
const mag=new T.Group;mag.position.set(HX,HY,0);S.add(mag);
const N0=46,P=.1,FX=11;
mk(box(0,FX-.06,-.75,-.7,-.8,.8),steel(),mag);
mk(box(-.4,FX+.12,-.75,.32,-.82,-.75),steel(),mag);
reg(near,mk(box(-.4,FX+.12,-.75,.32,.75,.82),steel(),mag));
reg(front,mk(box(FX+.06,FX+.12,-.75,.32,-.75,.75),steel(),mag));
mk(box(.3,FX-.06,-.7,-.04,-.5,.5),steel(0x7f8a93),mag);
// staple geometry: path in z-y, rectangular wire
const LEG=.75,HWZ=.605,WT=.045;
function stapleGeo(d,flat){ // d: distance crown centre -> lowest wire centre
 const c=.06,pts=[];const leg=[];const e=Math.max(0,LEG-d),r=.14,em=r*(Math.PI/2-1);
 let th=0,h=0;if(e>0){if(e>=em){th=Math.PI/2;h=e-em}else{let a=0,b=Math.PI/2;for(let i=0;i<30;i++){th=(a+b)/2;r*(th-Math.sin(th))<e?a=th:b=th}}}
 const s=LEG-r*th-h;
 for(let i=0;i<=4;i++){const a=i/4*Math.PI/2;leg.push([HWZ-c+c*Math.sin(a),-c+c*Math.cos(a)])}
 leg.push([HWZ,-s]);if(th>0)for(let i=1;i<=10;i++){const a=th*i/10;leg.push([HWZ-r*(1-Math.cos(a)),-s-r*Math.sin(a)])}
 if(h>0){const l=leg[leg.length-1];leg.push([l[0]-h,l[1]])}
 const path=[...leg.slice().reverse().map(([z,y])=>[z,y]),...leg.map(([z,y])=>[-z,y])];
 const L=[],Q=[];path.forEach((p,i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)];let dx=b[0]-a[0],dy=b[1]-a[1];const m=Math.hypot(dx,dy)||1;dx/=m;dy/=m;L.push([p[0]-dy*WT,p[1]+dx*WT]);Q.push([p[0]+dy*WT,p[1]-dx*WT])});
 return loft([{x:-.044,p:[...L,...Q.reverse()]},{x:.044,p:[...L,...Q]}])}
const strip=new T.InstancedMesh(stapleGeo(LEG),steel(0xd7dde1),N0);strip.castShadow=true;strip.receiveShadow=true;mag.add(strip);
{const m=new T.Matrix4;for(let i=0;i<N0;i++){m.setPosition(FX-P*(i+1),.05,0);strip.setMatrixAt(i,m)}}
strip.frustumCulled=false;
const hotM=M(HOT,.35,.35,{side:T.DoubleSide}),fired=mk(stapleGeo(LEG),hotM,mag);
const nextS=mk(stapleGeo(LEG),M(0xd7dde1,.7,.33,{side:T.DoubleSide}),mag);
const push=mk(loft([{x:-.7,p:rr(.62,-.03,.5,.08)},{x:0,p:rr(.62,-.03,.5,.08)}]),M(0xf2b632,.05,.45),mag);
{const g=new T.CylinderGeometry(.06,.06,FX-.5,12);g.rotateZ(Math.PI/2);g.translate(FX/2-1.9,.22,0);g.scale(.62,1,1);mk(g,steel(0x8c969e),mag)}
const spC=class extends T.Curve{getPoint(t){const a=t*Math.PI*2*17;return new T.Vector3(t,.22+.19*Math.cos(a),.19*Math.sin(a))}};
let spring=mk(new T.BufferGeometry,steel(0x4f9fd8),mag);
function setSpring(x1){spring.geometry.dispose();const c=new(class extends spC{getPoint(t){const p=super.getPoint(t);p.x=.5+t*(x1-.5);return p}});spring.geometry=new T.TubeGeometry(c,340,.04,7)}
// ---- arm
const arm=new T.Group;arm.position.copy(mag.position);S.add(arm);
const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const yt=x=>.98+.42*Math.sin(Math.PI*Math.min(1,Math.max(0,(x+1.2)/13.8)))-.28*(1-sm(-.9,.4,x)),aw=x=>1.18-.1*(x/12)-.18*(1-sm(-.9,0,x)),YB=x=>-.12+.12*sm(0,11,x),YI=.64;
function topSec(x){const w=aw(x),t=yt(x),r=.34,o=[];for(let i=0;i<=8;i++){const a=i/8*Math.PI/2;o.push([w-r+r*Math.cos(a),t-r+r*Math.sin(a)])}
 for(let i=0;i<=8;i++){const a=Math.PI/2+i/8*Math.PI/2;o.push([-w+r+r*Math.cos(a),t-r+r*Math.sin(a)])}
 o.push([-w,YB(x)],[-w+.12,YB(x)],[-w+.12,Math.min(YI,t-r-.02)],[w,Math.min(YI,t-r-.02)]);return o}
const xs=[];for(let i=0;i<=30;i++)xs.push(-.9+i/30*12.2);
mk(loft(xs.map(x=>({x,p:topSec(x)}))),red(),arm);
reg(near,mk(loft(xs.map(x=>{const w=aw(x),t=Math.min(YI,yt(x)-.36);return{x,p:[[w,t],[w-.12,t],[w-.12,YB(x)],[w,YB(x)]]}})),red(),arm));
{const s=[];const x0=11.315;s.push({x:x0,p:rr(aw(x0),YB(x0),yt(x0),.34)});for(let i=1;i<=9;i++){const a=i/9*Math.PI/2;s.push({x:x0+.62*Math.sin(a),p:rr(aw(x0)-.3*(1-Math.cos(a)),YB(x0)+.06*(1-Math.cos(a)),yt(x0)-.4*(1-Math.cos(a)),.34-.06*(1-Math.cos(a)))})}
 const m=reg(near,mk(loft(s),red(),arm));m.userData.cap=1}
const BB=-.65;const blade=mk(box(FX-.045,FX+.045,BB,.95,-.62,.62),steel(0x55697a),arm);
mk(box(FX-.5,FX+.05,.6,.85,-.62,.62),steel(0x55697a),arm);
// ---- paper
const paper=new T.Group;S.add(paper);
const cv=document.createElement('canvas');cv.width=1400;cv.height=1100;{const c=cv.getContext('2d');c.fillStyle='#fbfaf6';c.fillRect(0,0,1400,1100);
 c.translate(0,0);c.fillStyle='#33414d';c.fillRect(190,330,34,470);c.fillStyle='#aab4bc';for(let i=0;i<16;i++)c.fillRect(290+i*62,i%5==4?560:150,16,i%5==4?390:800)}
const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;
const X0=3.9,X1=16,Z0=-8,Z1=1.55,TH=PT/3;
for(let i=0;i<3;i++)for(const[a,b,l]of[[X0,CUT,null],[CUT,X1,front]]){
 const g=box(a,b,AT+i*TH+.003,AT+(i+1)*TH-.003,Z0,Z1),p=g.attributes.position,u=g.attributes.uv;
 for(let k=0;k<p.count;k++)u.setXY(k,(p.getX(k)-X0)/(X1-X0),(p.getZ(k)-Z0)/(Z1-Z0));
 const side=M([0xf3efe4,0xdde8ef,0xf3efe4][i],0,.85),top=M(0xffffff,0,.85,i==2?{map:tex}:{});
 const m=mk(g,[side,side,top,side,side,side],paper);l&&l.push(m)}
// ---- helpers
function fade(m,o){const ms=Array.isArray(m.material)?m.material:[m.material];for(const x of ms){const tr=o<.995;if(x.transparent!==tr){x.transparent=tr;x.needsUpdate=true}x.opacity=o;x.depthWrite=!tr}m.visible=o>.015;m.castShadow=o>.6}
const E=(a,b,t)=>sm(a,b,t),mix=(a,b,k)=>a+(b-a)*k;
const K=[ // t, pos, target ; pairs of holds with drift
[0,[17,9.5,21],[1.6,1.5,-.2]],[2.6,[12,8,22.5],[1,1.6,0]],
[3.6,[3.5,5.2,23],[.3,1.7,0]],[6.1,[4.6,5,22],[.6,1.7,0]],
[7.1,[9.5,4.6,14],[3,1.6,0]],[7.9,[9.2,4.3,13],[3.2,1.6,0]],
[8.7,[7.9,2.9,6.6],[4.5,1.55,0]],[10.0,[7.7,2.7,6.2],[4.6,1.5,0]],
[11,[10.6,1.75,1.5],[5,.98,0]],[13.3,[10.2,1.65,1],[5,.95,0]],
[14.3,[7.8,4.5,8],[4.2,2.2,0]],[15.9,[7.4,4.3,7.4],[4.3,2.3,0]],
[17.1,[15.5,8.6,12.5],[5.4,1,-.5]],[18.5,[15,8.9,12],[5.5,1,-.5]]];
function camAt(t){let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],hold=i%2==0;let k=Math.min(1,Math.max(0,(t-a[0])/(b[0]-a[0])));if(!hold)k=k*k*(3-2*k);
 const l=(p,q)=>p.map((v,j)=>mix(v,q[j],k));cam.position.set(...l(a[1],b[1]));cam.lookAt(...l(a[2],b[2]));cam.updateMatrixWorld()}
const out=document.createElement('canvas');out.width=W;out.height=H;document.body.append(out);const c=out.getContext('2d');
const CAP=[[2.9,6.0,'','Inside, a spring keeps pushing a strip of staples forward'],[6.4,8.0,'1','Press down: the arm clamps the paper'],[8.3,10.0,'2','The blade cuts one staple off the strip'],
[10.5,13.4,'3','Legs pierce the paper, and the anvil folds them in'],[13.9,16.0,'4','Let go: the spring slides the next staple into place'],[16.6,99,'','Cut, pierce, fold. Done.']];
const FONT='"Inter Display",Inter,"Segoe UI",Arial,sans-serif';
function pill(x,y,w,h,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,h/2);c.fill()}
function label(v,obj,dx,dy,txt,a){if(a<=0)return;const p=obj.localToWorld(new T.Vector3(...v)).project(cam),x=(p.x+1)/2*W,y=(1-p.y)/2*H;
 c.globalAlpha=a;c.font=`600 34px ${FONT}`;const w=c.measureText(txt).width+44,X=x+dx,Y=y+dy;
 c.strokeStyle='#1d2830';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x,y,9,0,7);c.fill();c.stroke();
 pill(X-w/2,Y-29,w,58,'#1d2830');c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,X,Y+2);c.globalAlpha=1}
window.draw=t=>{
 const D=Math.PI/180;
 const down=E(6.5,7.6,t),up=E(13.7,14.7,t),magA=6*(1-down+up)*D;
 // blade displacement above final (at radius FX)
 let s; // staple travel 0...75
 const gap=.21,s1=.2,s2=.34,S3=.75;
 // rel lift: open=.96 ; contact at .75
 let lift=mix(.96,.79,E(6.9,7.7,t));lift=mix(lift,.75-s1,E(8.9,9.7,t));lift=mix(lift,.75-.40,E(10.9,11.8,t));lift=mix(lift,0,E(11.9,12.9,t));lift=mix(lift,.96,up);
 s=t<13.3?Math.max(0,.75-lift):.75;
 mag.rotation.z=magA;arm.rotation.z=magA+Math.asin(lift/FX);
 const pin=1.9*0+13*(1-E(.3,2.1,t)),po=E(15.7,17.0,t);
 paper.position.set(pin+po*1.9,po*.0,po*1.2);
 // staple
 const inPaper=t>=13.3;const low=AT-GD+WT; // lowest wire centre
 const crownW=HY+.05-s, d=Math.min(LEG,crownW-low);
 const key=d.toFixed(4);if(fired.userData.k!==key){fired.geometry.dispose();fired.geometry=stapleGeo(d);fired.userData.k=key}
 if(inPaper){if(fired.parent!==paper)paper.add(fired);fired.position.set(HX+FX,HY+.05-.75,0)}
 else{if(fired.parent!==mag)mag.add(fired);fired.position.set(FX,.05-s,0)}
 hotM.color.set(0xd7dde1).lerp(new T.Color(HOT),E(8.0,8.5,t));
 const feed=E(14.75,15.25,t);
 strip.position.x=feed*P;nextS.visible=false;
 if(feed>0){nextS.visible=true;nextS.position.set(FX-P+feed*P+.002,.0505,0);nextS.scale.setScalar(1.004);nextS.material.color.set(0xd7dde1).lerp(new T.Color(HOT),E(14.9,15.4,t)*(1-E(16.2,17,t)))}
 const px=FX-P*N0-.05+feed*P;push.position.x=px;setSpring(px-.7);
 // return spring ribbon
 {const x0=-3.4,y0=.52,loc=new T.Vector3(5.6,-.76,0).applyAxisAngle(new T.Vector3(0,0,1),magA).add(mag.position),n=14,ps=[],ix=[];
  for(let i=0;i<=n;i++){const k=i/n,x=mix(x0,loc.x,k),y=mix(y0,loc.y-.02,k*k*(3-2*k)*.35+.65*k*k);ps.push(x,y,-.3,x,y,.3);if(i<n){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}
  const g=ribbon.geometry;g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setIndex(ix);g.computeVertexNormals()}
 const nr=mix(1,.12,E(2.6,3.4,t)*(1-E(15.9,16.7,t)));near.forEach(m=>fade(m,m.userData.cap?nr*mix(1,0,E(10,10.6,t)*(1-E(13.6,14.2,t))):nr*(1-.99*E(10,10.6,t)*(1-E(13.6,14.2,t)))));
 const fr=1-E(10.0,10.7,t)*(1-E(13.4,14,t));front.forEach(m=>fade(m,m.parent===mag?Math.min(nr,fr):fr));
 camAt(t);S.updateMatrixWorld(true);R.render(S,cam);
 c.globalAlpha=1;c.drawImage(R.domElement,0,0);
 // text
 {const a=E(.2,.7,t)*(1-E(2.3,2.7,t));if(a>0){c.globalAlpha=a;c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='alphabetic';c.font=`700 104px ${FONT}`;c.fillText('How a stapler works',110,190);c.globalAlpha=1}}
 const la=i=>E(3.5+i*.3,3.8+i*.3,t)*(1-E(5.8,6.1,t));
 label([FX,.35,.3],arm,150,-190,'Driver blade',la(0));label([FX-2.4,.1,.5],mag,-60,-330,'Staples',la(1));label([3.2,.3,.1],mag,-120,-270,'Spring and pusher',la(2));label([5.2,AT-.05,1.05],base,170,130,'Anvil',la(3));
 {const a=E(12,12.3,t)*(1-E(13.2,13.5,t));label([4.95,AT-.13,.85],base,-330,60,'Anvil',a)}
 for(const[a,b,n,txt]of CAP){const o=E(a,a+.3,t)*(1-E(b-.25,b,t));if(o<=0)continue;c.globalAlpha=o;c.font=`600 48px ${FONT}`;const tw=c.measureText(txt).width,ex=n?84:0,w=tw+ex+80,x=(W-w)/2,y=930;
  pill(x,y,w,92,'#ffffff');if(n){c.fillStyle='#d8402f';c.beginPath();c.arc(x+54,y+46,32,0,7);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`700 40px ${FONT}`;c.fillText(n,x+54,y+48);c.font=`600 48px ${FONT}`}
  c.fillStyle='#1d2830';c.textAlign='left';c.textBaseline='middle';c.fillText(txt,x+40+ex,y+49);c.globalAlpha=1}
};
window.grab=t=>{draw(t);return out.toDataURL('image/jpeg',.92)};
document.fonts.load('600 48px "Inter Display"').finally(()=>window.ready=1);
