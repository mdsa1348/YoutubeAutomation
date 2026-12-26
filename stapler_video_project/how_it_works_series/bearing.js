import {T,S,M,steel,red,dark,HOT,YEL,mk,grp,floor,E,mix,box,rev,cylZ,ring,arrow,V3,show,fade} from './kit.js';
const PI=Math.PI,Rm=2.5,b=.55,N=9,rot=g=>g.rotateX(PI/2);floor(-4.4);
const groove=(s)=>[...Array(17)].map((_,i)=>{const a=PI*(.2+.6*i/16);return[Rm+s*Math.sin(a)*(b+.02),-Math.cos(a)*(b+.02)]});
const outer=grp(),inner=grp(),cage=grp();
mk(rot(rev([[3.6,-.8],...groove(1).map(p=>p),[3.6,.8]].map((p,i,q)=>i===0?[3.6,-.8]:i===q.length-1?[3.6,.8]:p).flatMap((p,i,q)=>i===0?[p,[2.9,-.8]]:i===q.length-1?[[2.9,.8],p]:[p]))),steel(0xa7b2bb),outer);
mk(rot(rev([[1.3,-.8],[2.1,-.8],...groove(-1),[2.1,.8],[1.3,.8]])),steel(0xc3ccd3),inner);
mk(cylZ(1.29,-2.6,2.6),red(),inner);mk(box(-.16,.16,.4,1.1,2.6,2.64,.01),M(0xffffff),inner);mk(ring(0,.1,.8,.84,.01).translate(1.7,0,0),M(HOT),inner);
const cv=document.createElement('canvas');cv.width=256;cv.height=128;const k=cv.getContext('2d');k.fillStyle='#d5dce1';k.fillRect(0,0,256,128);k.fillStyle='#ff7a1a';k.fillRect(0,0,128,128);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
const balls=[...Array(N)].map((_,i)=>{const g=grp(cage),x=mk(new T.SphereGeometry(b-.01,40,28).rotateX(PI/2),M(0xffffff,.45,.25,{map:tx}),g);g.position.set(Rm*Math.cos(i*2*PI/N),Rm*Math.sin(i*2*PI/N),0);return g});
{for(let i=0;i<N;i++){const s=new T.Shape,a=(i+.5)*2*PI/N,w=2*PI/N/2-.255;s.absarc(0,0,2.72,a-w,a+w,false);s.absarc(0,0,2.28,a+w,a-w,true);s.closePath();mk(new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false,curveSegments:12}).translate(0,0,-.25),M(YEL,.3,.45),cage)}mk(ring(2.38,2.62,-.66,-.6,0),M(YEL,.3,.45),cage)}
const shield=grp();mk(ring(2.12,2.88,.66,.78,.02),red(),shield);
mk(box(-2.6,2.6,-4.4,-3.55,-.8,.8,.06),dark());for(const s of[-1,1])mk(box(s<0?-3.2:2.3,s<0?-2.3:3.2,-4.4,-2.6,-.8,.8,.05),dark());
const ri=Rm-b,ro=Rm+b,TH=t=>t<6.4?t*1.6:t<13?10.24+(t-6.4)*1.1:17.5+(t-13)*2.2;
show({title:'How a ball bearing works',dur:22,
 cam:[[0,32,16,24,0,-.3],[2.6,26,14,23,0,-.3],[3.8,16,9,16,0,-.3],[6.2,13,9,15.6,0,-.3],[7.2,10,8,12.5,0,.2],[9.6,8,8,12,0,.2],[10.6,8,12,5.6,.2,2.4],[13,5,12,5.2,.2,2.4],[14,16,16,9,.6,1.3],[16.2,14,16,8.7,.6,1.3],[17.4,20,12,16,0,-.4],[19.4,22,12,16,0,-.4],[20.6,32,16,20,0,-.6],[22,34,16,19.6,0,-.6]],
 steps:[[2.9,6.1,'Steel balls sit in grooves between two rings'],[6.6,9.7,'The shaft turns the inner ring'],[10.2,13.1,'The balls roll instead of sliding, so there is little friction'],[13.6,16.4,'The cage keeps the balls apart, so they never rub'],[16.9,19.4,'The outer ring stays still and carries the load'],[20.2,99,'Turn, roll, carry. Done.']],
 labels:[[3.8,6.1,[-2.4,2.4,.8],-300,-60,'Outer ring'],[4.1,6.1,[1.3,1.3,.8],380,-160,'Inner ring'],[4.4,6.1,[2.4,.5,.4],380,60,'Balls'],[4.7,6.1,[0,0,2.6],-430,120,'Shaft'],[14,16.4,[Rm*Math.cos(1.05),Rm*Math.sin(1.05),.3],330,-90,'Cage']],
 arrows:[[17.1,19.4,[0,1.2,2.4],[0,-.5,2.6]]],
 update(t){const a=TH(t),w=a*ri/(ri+ro);inner.rotation.z=a;cage.rotation.z=w;const s=(w*Rm-a*ri)/b;for(const x of balls)x.rotation.z=s-w;fade(shield,1-E(2.7,3.4,t)*(1-E(19.6,20.3,t)))},
 events:[[0,'whir',6.4],[6.7,'slide',2],[10.3,'whir',3],[13.8,'tick'],[14.2,'tick'],[14.6,'tick'],[17.1,'clunk'],[17,'whir',5]]});
