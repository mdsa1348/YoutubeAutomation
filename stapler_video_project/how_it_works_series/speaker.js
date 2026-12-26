import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,V3,kf,show,flow,fade,clampf,poly,ex,decal,pipe} from './kit.js';
// axis = x, sound goes to the right. Cut at z=0
const PI=Math.PI,rx=g=>g.rotateZ(-PI/2);floor(-3.9);const st=steel(0x9aa7b1);
const parts={back:[[0,-2.6],[2.0,-2.6],[2.0,-2.2],[.62,-2.2],[.62,-.75],[0,-.75]],mag:[[1.05,-2.2],[2.0,-2.2],[2.0,-1.15],[1.05,-1.15]],top:[[.82,-1.15],[2.0,-1.15],[2.0,-.75],[.82,-.75]],bas:[[1.3,-.75],[1.45,-.75],[3.35,1.35],[3.7,1.35],[3.7,1.55],[3.2,1.55],[1.3,-.6]]};
const MM={back:st,mag:M(0xd8402f,.1,.45),top:steel(0x7d8b96),bas:dark()};const front=grp();for(const k in parts){mk(rx(rev(parts[k],'back')),MM[k]);mk(rx(rev(parts[k],'front')),k==='bas'?dark():k==='mag'?red():steel(),front)}
const mov=grp(),C1=[[.74,-1.75],[.79,-1.75],[.79,.02],[2.9,1.4],[2.9,1.48],[.74,.1]];mk(rx(rev(C1,'back')),M(0xf2ead8,0,.8),mov);const cf=grp(mov);mk(rx(rev(C1,'front')),M(0x48535d,0,.75),cf);const dome=[...Array(12)].map((_,i)=>{const a=i/11*PI/2;return[.76*Math.cos(a),.1+.45*Math.sin(a)]});mk(rx(rev([...dome,...dome.slice().reverse().map(p=>[p[0]*.94,p[1]-.05])],'back')),M(0x2d3640,.1,.5),mov);mk(rx(rev([...dome,...dome.slice().reverse().map(p=>[p[0]*.94,p[1]-.05])],'front')),M(0x2d3640,.1,.5),cf);
const coils=[];for(let i=0;i<9;i++)for(const p of['back','front']){const y=-1.55+i*.115;coils.push(mk(rx(rev([[.79,y],[.87,y],[.87,y+.1],[.79,y+.1]],p)),M(HOT,.6,.35),p==='front'?cf:mov))}
// rubber edge follows the cone
const sur=mk(new T.BufferGeometry(),M(0x2d3640,.05,.7)),surF=mk(new T.BufferGeometry(),M(0x2d3640,.05,.7),front);function surround(d){for(const[m,p]of[[sur,'back'],[surF,'front']]){m.geometry.dispose();const q=[];for(let i=0;i<=10;i++){const u=i/10;q.push([mix(2.86,3.32,u),mix(1.44+d,1.5,u)+.22*Math.sin(u*PI)])}const r=q.slice().reverse().map(a=>[a[0],a[1]-.06]);m.geometry=rx(rev([...q,...r],p))}}
mk(box(-.5,.4,-3.9,-3.5,-1.6,1.6,.05),dark());mk(box(-.25,.15,-3.6,-1.9,-1.2,-.9,.03),dark());mk(box(-2.4,-1.4,-3.9,-1.95,-1,1,.05),dark());
mk(pipe([[-.2,-.9,-.9],[-.4,-1.7,-1.6],[-2.5,-3,-1.7],[-5.4,-3.6,-1]],.05,60),M(HOT,.5,.4));mk(pipe([[-.2,-.7,-1],[-.5,-1.5,-1.9],[-2.6,-2.9,-2],[-5.4,-3.6,-1.4]],.05,60),dark());mk(box(-7.4,-5.3,-3.9,-2.7,-2,.2,.1),dark());const dl=decal('♪',1,.9,'#fff',260);dl.position.set(-6.35,-3.3,.24);S.add(dl);
const waves=[...Array(18)].map(()=>{const m=mk(new T.TorusGeometry(1,.035,10,60,PI*.62).rotateZ(-PI*.31),new T.MeshBasicMaterial({color:BLU,transparent:true}));m.castShadow=false;return m});
const T0=13.2,F=t=>t<T0?3:t<16.6?.9:t<18.4?3:t<20?.9:3,ph=[],em=[];{let a=0;for(let i=0;i<=24*120;i++){const t=i/120;if(i===Math.round(T0*120))a=-.25;const o=a;a+=F(t)/120;if(t>T0&&Math.floor(a-.25)>Math.floor(o-.25))em.push(t);ph.push(a)}}
const P=t=>ph[Math.max(0,Math.min(ph.length-1,Math.round(t*120)))];
const X=t=>t<6.6?.13*(1-E(2.2,2.8,t))*Math.sin(2*PI*P(t)):t<T0?.34*E(7,9,t)-.68*E(10.4,12.4,t):(.34-.2*E(16.4,17,t)*(1-E(18.2,18.6,t))-.2*E(19.8,20.2,t))*Math.sin(2*PI*P(t));
const CUR=t=>t<6.6?0:t<T0?E(6.7,7,t)-2*E(10.1,10.4,t):Math.sin(2*PI*P(t));
show({title:'How a loudspeaker works',dur:22.5,
 cam:[[0,42,10,25,.4,-.4],[2.6,34,9,24,.4,-.4],[3.8,8,6,18,-.2,-.1],[6.2,5,6,17.6,-.2,-.1],[7.2,3,6,9.4,-.9,.9],[9.8,2,6,9.2,-.9,.9],[10.7,3,6,14,.2,.1],[13.1,3,6,13.7,.2,.1],[14,4,6,22,3,0],[16.6,6,6,21.6,3,0],[17.4,20,8,24,2,-.2],[22.5,38,10,24,1,-.4]],
 steps:[[2.9,6.1,'Music arrives as a changing electric current'],[6.6,9.9,'Current turns the coil into a magnet, so it gets pushed'],[10.2,13.2,'Swap the current, and the magnet pulls it back'],[13.7,16.7,'The coil shakes the paper cone, and the cone shakes the air'],[17,19.5,'Fast shakes make high notes, slow shakes make low notes'],[20.1,99,'Current, push, shake, sound. Done.']],
 labels:[[3.8,6.1,[-1.7,1.6,.1],-280,-130,'Magnet'],[4.1,6.1,()=>[-1.1+mov.position.x,-.85,.1],-430,190,'Coil'],[4.4,6.1,()=>[.9+mov.position.x,2,0],-130,-130,'Paper cone'],[14.2,16.6,[4.6,1.4,0],100,-280,'Sound waves']],
 arrows:[[7,9.6,()=>[mov.position.x-.1,0,.2],()=>[mov.position.x+.9,0,.2]],[10.4,12.9,()=>[mov.position.x+.9,0,.2],()=>[mov.position.x-.1,0,.2],'#3d8fd6']],
 update(t){const x=X(t);mov.position.x=x;surround(x);const cur=CUR(t),c=cur>0?0xff7a1a:0x3d8fd6;for(const m of coils){m.material.emissive.set(c);m.material.color.set(t>10.2&&t<16.8?c:0xff7a1a);m.material.emissiveIntensity=.55*Math.abs(cur)*E(6.4,7,t)*(1-E(16.6,17.2,t))}
  const on=1-E(21.6,22.4,t),past=em.filter(e=>e<=t).reverse();waves.forEach((m,i)=>{const e=past[i],s=e===undefined?99:(t-e)*1.5;m.position.set(1.5,0,0);m.scale.setScalar(1.2+s);m.material.opacity=s>9?0:on*Math.min(1,s*4)*Math.max(0,1-s/6)*.8;m.visible=m.material.opacity>.02});
  const o=E(2.7,3.4,t)*(1-E(17,17.8,t));fade(front,1-o);fade(cf,1-o)},
 events:[[.2,'hum',2.4,220],[6.7,'hum',3,75],[10.2,'hum',3,75],[13.6,'hum',3,110],[16.6,'hum',1.8,330],[18.4,'hum',1.6,110],[20,'hum',2.3,330]]});
