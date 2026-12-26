// Short-hand tools on top of common.js, used by the newer topics
import * as C from './common.js';export * from './common.js';
const {T,S,M,mk,grp,ex,rev,cyl,E,mix,win,label,arrow,fade}=C,PI=Math.PI;
export const V3=(x,y,z=0)=>new T.Vector3(x,y,z),orange=(o={})=>M(C.HOT,.15,.35,o),clear=(c=0xbfdcea,o=.3)=>M(c,.05,.15,{transparent:true,opacity:o,depthWrite:false});
export const kf=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],E(k[i][0],k[i+1][0],t));return k.at(-1)[1]};
export const lin=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=0;i<k.length-1;i++)if(t<k[i+1][0])return mix(k[i][1],k[i+1][1],(t-k[i][0])/(k[i+1][0]-k[i][0]));return k.at(-1)[1]};
export const cylX=(r,a,b,r2=r)=>cyl(r,a,b,r2).rotateZ(-PI/2),cylZ=(r,a,b,r2=r)=>cyl(r,a,b,r2).rotateX(PI/2);
export const ring=(r0,r1,z0,z1,b=.03)=>{const s=new T.Shape;s.absarc(0,0,r1,0,2*PI);if(r0>0){const h=new T.Path;h.absarc(0,0,r0,0,2*PI);s.holes.push(h)}return ex(s,z0,z1,b)};
export const plate=(p,holes,z0,z1,b=0)=>{const s=C.poly(p);for(const[x,y,r]of holes){const h=new T.Path;h.absarc(x,y,r,0,2*PI);s.holes.push(h)}return ex(s,z0,z1,b)};
// straight bar that can be re-placed between two moving points
export function bar(r,m,p=S){const x=mk(new T.CylinderGeometry(r,r,1,18),m,p);x.set=(a,b)=>{const d=b.clone().sub(a);x.position.copy(a).addScaledVector(d,.5);x.scale.y=Math.max(.001,d.length());x.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());return x};return x}
// involute gear, one tooth centred on angle 0
export function gear(N,m,z0,z1,bore=.3,b=.02){const r=N*m/2,rb=r*Math.cos(PI/9),ra=r+m*.95,rf=r-1.2*m,inv=a=>Math.tan(a)-a,B=q=>PI/(2*N)*.96+inv(PI/9)-inv(Math.acos(Math.min(1,rb/Math.max(q,rb)))),p=[];
 for(let i=0;i<N;i++){const c=i*2*PI/N,a=[];for(let k=0;k<=8;k++){const q=mix(rf,ra,k/8);a.push([q,B(q)])}for(const[q,w]of a)p.push([q*Math.cos(c-w),q*Math.sin(c-w)]);for(const[q,w]of a.reverse())p.push([q*Math.cos(c+w),q*Math.sin(c+w)])}return plate(p,[[0,0,bore]],z0,z1,b)}
// moving dots along a path (list of points or a function u -> point)
export function flow(n,r,c=0xffe25e,p=S){const m=[...Array(n)].map(()=>mk(new T.SphereGeometry(r,14,10),new T.MeshBasicMaterial({color:c}),p));for(const x of m)x.castShadow=false;const col=new T.Color;
 return{m,set(path,ph,k=1,color){let f=path;if(Array.isArray(path)){const v=path.map(q=>q.isVector3?q:V3(...q)),L=v.slice(1).map((q,i)=>q.distanceTo(v[i])),T0=L.reduce((a,b)=>a+b);f=u=>{let d=u*T0;for(let i=0;i<L.length;i++){if(d<=L[i])return v[i].clone().lerp(v[i+1],d/L[i]);d-=L[i]}return v.at(-1).clone()}}
  m.forEach((x,i)=>{const u=(((i/n+ph)%1)+1)%1;x.position.copy(f(u,i));const e=Math.min(1,u*12,(1-u)*12);x.scale.setScalar(Math.max(.001,k*e));x.visible=k*e>.02;if(color)x.material.color.copy(col.set(color(u,i)))})}}}
export const loop=(pts,closed=false,ten=.5)=>new T.CatmullRomCurve3(pts.map(p=>V3(...p)),closed,'catmullrom',ten);
export const pipe=(pts,r,n=90)=>new T.TubeGeometry(loop(pts),n,r,16);
export const decal=(txt,w,h,col='#fff',px=90)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const k=c.getContext('2d');k.fillStyle=col;k.font=`700 ${px}px Inter,"Segoe UI",Arial`;k.textAlign='center';k.textBaseline='middle';k.fillText(txt,256,c.height/2);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true}));return m};
export const mixCol=(a,b,k)=>new T.Color(a).lerp(new T.Color(b),k);
export const clampf=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
// cam: [time, angle round, angle up, distance, x, y, z of the point looked at]
export function show(V){const rad=PI/180,n=V.steps.length;
 C.start({title:V.title,dur:V.dur,auto:true,cam:V.cam.map(([t,az,el,d,x,y,z=0])=>[t,[x+d*Math.sin(az*rad)*Math.cos(el*rad),y+d*Math.sin(el*rad),z+d*Math.cos(az*rad)*Math.cos(el*rad)],[x,y,z]]),
  cap:V.steps.map(([a,b,s],i)=>[a,i===n-1?99:b,i&&i<n-1?String(i):'',s]),update:V.update,events:[...(V.events||[]),[V.steps.at(-1)[0],'chime']],
  over(t){for(const[a,b,p,dx,dy,s]of V.labels||[]){const o=win(a,b,t,.3);if(o>0)label(typeof p==='function'?p(t):p,dx,dy,s,o)}for(const[a,b,p,q,c]of V.arrows||[]){const o=win(a,b,t,.3);if(o>0)arrow(typeof p==='function'?p(t):p,typeof q==='function'?q(t):q,o,c)}if(V.over)V.over(t)}})}
