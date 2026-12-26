import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,poly,ex,ring,cylZ,V3,kf,show,fade,clampf,decal,loop} from './kit.js';
// three notched wheels on one spindle (axis z). The shackle has a foot under them that needs all three notches
const PI=Math.PI,D=PI/180,L=330;floor(-9);
const T1=2*L+100,A2=T1-500,A3=A2+210,FIN=[100,A2,A3]; // where each wheel ends up, back to front
const back=grp();mk(box(-3.0,3.0,-2.6,2.35,-2.55,-2.4,.05),steel(0x7d8b96),back);
const cs=grp(),RD=red();mk(box(-3,-2.75,-2.6,2.35,-2.4,1.3,.04),RD,cs);mk(box(2.75,3,-2.6,2.35,-2.4,1.3,.04),RD,cs);mk(box(-3,3,-2.72,-2.45,-2.55,1.3,.04),RD,cs);mk(box(-3,3,2.2,2.45,-2.55,-.95,.02),RD,cs);mk(box(-3,3,2.2,2.45,.0,1.3,.02),RD,cs);mk(box(-1.95,1.95,2.2,2.45,-1,.05,.0),RD,cs);mk(box(-3,3,-2.72,2.45,1.15,1.35,.05),RD,cs);
mk(cylZ(.18,-2.4,1.5),steel());
function wheel(n){const p=[],w=.24,r=1.5,d=.85,a0=Math.asin(w/r);for(let i=0;i<=90;i++){const a=n+a0+(2*PI-2*a0)*i/90;p.push([r*Math.cos(a),r*Math.sin(a)])}for(const[u,v]of[[d,-w],[d,w]])p.push([u*Math.cos(n)-v*Math.sin(n),u*Math.sin(n)+v*Math.cos(n)]);return ex(poly(p),-.18,.18,.03)}
const Z=[-1.6,-.75,.1],col=[0x4f9fd8,0xf2b632,0xb4bec6],W=Z.map((z,i)=>{const g=grp();g.position.z=z;const n=-PI/2+FIN[i]*D;mk(wheel(n),i<2?M(col[i],.35,.38):steel(col[i]),g);const f=mk(box(.92,1.42,-.05,.05,.19,.2,0),M(HOT,0,.5),g);f.rotation.z=n+.27;f.visible=false;const c=mk(box(.55,.83,-.24,.24,-.19,.19,.0),M(HOT,.1,.45),g);c.rotation.z=n;
 if(i>0){const m=mk(cylZ(.12,-.18-.32,-.1).translate(1.05,0,0),dark(),g)}if(i<2){mk(cylZ(.12,.1,.18+.32).translate(1.05*Math.cos(15*D),1.05*Math.sin(15*D),0),dark(),g)}return g});
// shackle with its foot
const sh=grp(),arch=[...Array(25)].map((_,i)=>{const a=PI-i/24*PI;return[2.35*Math.cos(a),3.7+1.9*Math.sin(a),-.47]});
mk(new T.TubeGeometry(loop([[-2.35,1.95,-.47],[-2.35,3,-.47],...arch,[2.35,3,-.47],[2.35,1,-.47],[2.35,-1.75,-.47]]),160,.3,20),steel(0xc3ccd3),sh);mk(new T.CylinderGeometry(.3,.3,.02,24).translate(-2.35,1.95,-.47),steel(),sh);
const FT=M(HOT,.25,.4);mk(box(2.12,2.58,-2.02,-1.72,-2.3,-.2,.04),FT,sh);mk(box(-.17,2.58,-2.02,-1.72,-2.3,-2.0,.04),FT,sh);mk(box(-.17,.17,-1.98,-1.62,-2.25,.4,.03),FT,sh);
const dial=grp();dial.position.z=1.45;mk(ring(0,1.6,0,.3,.06),dark(),dial);mk(ring(0,.75,.3,.75,.08),dark(),dial);mk(box(-.07,.07,.2,.68,.7,.78,.01),M(0xffffff),dial);for(let i=0;i<40;i++){const b=mk(box(i%5?1.4:1.3,1.55,-.015,.015,.3,.31,0),M(0xffffff),dial);b.rotation.z=i*PI/20;if(i%5===0){const d=decal(String(i),.42,.32,'#fff',330);const a=PI/2-i*PI/20;d.position.set(1.1*Math.cos(a),1.1*Math.sin(a),.32);d.rotation.z=a-PI/2;dial.add(d)}}
const mark=mk(ex(poly([[-.14,1.95],[.14,1.95],[0,1.7]]),1.36,1.42),M(0xffffff));
const AN=t=>t<9.9?0:kf([[10,0],[13.1,T1],[13.6,T1],[15.6,A2],[16,A2],[17.2,A3]],t),tb=[];{let a=[0,0,0];for(let i=0;i<=24*120;i++){const w3=AN(i/120),w2=clampf(a[1],w3-L,w3),w1=clampf(a[0],w2-L,w2);a=[w1,w2,w3];tb.push(a)}}
const UP=t=>.05*Math.max(0,Math.sin((t-7.4)*PI/.7))*(t>7.4&&t<9.5?1:0)+.52*E(18.1,19.2,t);
show({title:'How a combination lock works',dur:23,
 cam:[[0,24,10,28,0,2.2],[2.6,20,9,27,0,2.2],[3.8,48,2,20,0,.9],[6.2,46,0,19.6,0,.9],[7.2,50,-14,13,.3,-.6],[9.6,48,-15,12.7,.3,-.6],[10.6,44,-6,14,.1,-.2],[13.4,46,-10,13.8,.1,-.2],[16.6,48,-20,13.4,.1,-.4],[17.6,52,-27,12,.3,-.8],[19.4,50,-25,12.4,.3,-.6],[20.4,26,6,24,0,1.5],[23,20,8,24.6,0,1.5]],
 steps:[[2.9,6.1,'Inside, three wheels guard the way out'],[6.6,9.7,'The steel loop has a foot, and the wheels block it'],[10,13.3,'Turn the dial: pins make it drag all three wheels along'],[13.6,17.3,'Turn back, then forward: each wheel stops in its place'],[17.6,19.6,'Now all three gaps line up, and the foot slides in'],[20.4,99,'Turn, line up, pull. Done.']],
 labels:[[3.8,6.1,()=>[0,1.4,Z[1]],-330,-230,'Three wheels'],[4.1,6.1,[-1.2,-.6,1.7],-330,90,'Dial'],[4.4,6.1,[2.35,3.4,-.47],230,-120,'Steel loop'],[7,9.6,()=>[.1,-1.85+sh.position.y,.35],-330,60,'Foot'],[10.8,13.1,()=>W[2].localToWorld(V3(1.05,0,-.4)),330,-230,'Pin'],[17.8,19.5,[0,-1.2,.3],-380,-60,'Gaps in line']],
 arrows:[[7.4,9.5,[2.35,.1,.2],[2.35,1.3,.2]],[17.9,19.5,[2.35,.1,.2],[2.35,1.3,.2]]],
 over(t){},
 update(t){const a=tb[Math.min(tb.length-1,Math.round(t*120))];W.forEach((w,i)=>w.rotation.z=-a[i]*D);dial.rotation.z=-a[2]*D;sh.position.y=UP(t);const o=E(2.7,3.4,t)*(1-E(19.6,20.4,t));fade(cs,1-o*.965);mark.visible=o<.5;fade(dial,1-o*.8)},
 events:[[7.4,'clunk'],[8.8,'clunk'],[10,'slide',3],...[...Array(26)].map((_,i)=>[10.4+i*.1,'tick']),[11.4,'click'],[12.4,'click'],...[...Array(16)].map((_,i)=>[13.8+i*.11,'tick']),[15,'click'],...[...Array(9)].map((_,i)=>[16.1+i*.11,'tick']),[18.2,'slide',.9],[19.1,'clunk']]});
