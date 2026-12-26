import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,rev,cyl,cylX,cylZ,ring,bar,V3,show,flow,fade,clampf,poly,ex,win,mixCol} from './kit.js';
// cylinder along x around x=-4. Crank at (CX,0). Cut at z=0
const PI=Math.PI,CX=5.2,CR=1.15,ROD=4.2,CY=-4.2,HL=1.75,B=1.0;floor(-3.6);const w=steel(0xb4bec6);
const plates=(z0,z1,m,p)=>{const L=CY-HL-.35,Rr=CY+HL+.35,b=(a,c,d,e)=>mk(box(a,c,d,e,z0,z1,0),m,p);b(L-.25,L,-B-.3,B+.3);b(Rr,Rr+.25,-B-.3,-.16);b(Rr,Rr+.25,.16,B+.3);b(L,Rr,-B-.3,-B);
 b(L+.38,CY-.95,B,B+.3);b(CY-.55,CY-.25,B,B+.3);b(CY+.25,CY+.55,B,B+.3);b(CY+.95,Rr-.38,B,B+.3); // floor between bore and passages
 b(L-.25,L,B+.3,B+.75);b(Rr,Rr+.25,B+.3,B+.75);b(L,CY-.95,B+.6,B+.75);b(CY+.95,Rr,B+.6,B+.75);b(CY-.55,CY-.25,B+.3,B+.75);b(CY+.25,CY+.55,B+.3,B+.75);
 b(CY-1.75,CY-1.6,B+.75,B+1.75);b(CY+1.6,CY+1.75,B+.75,B+.95);b(CY+1.6,CY+1.75,B+1.2,B+1.75);b(CY-1.6,CY-.25,B+1.6,B+1.75);b(CY+.25,CY+1.6,B+1.6,B+1.75)};
plates(-.35,0,w);mk(box(CY-HL-.6,CY+HL+.6,-B-.3,B+.75,-1.35,-.35,.03),w);mk(box(CY-1.75,CY+1.75,B+.75,B+1.75,-1.35,-.35,.03),w);
const front=grp();mk(box(CY-HL-.6,CY+HL+.6,-B-.3,B+.75,.02,1.35,.06),red(),front);mk(box(CY-1.75,CY+1.75,B+.75,B+1.75,.02,1.1,.06),red(),front);
mk(cyl(.36,B+1.7,4.3).translate(CY,0,-.1),dark());mk(box(CY-.3,CY+.3,B+.35,B+.72,-1.7,-.36,.0),dark());
mk(box(-7,7.4,-3.6,-3.2,-1.7,1.7,.08),dark());mk(box(CY-1.4,CY+1.4,-3.2,-B-.3,-1,0,.05),dark());mk(box(CX-.4,CX+.4,-3.2,.4,-2.2,-1.7,.05),dark());
// moving parts
const pis=grp();mk(box(-.24,.24,-B+.02,B-.02,-.34,.02,.03),steel(0xe3e8eb),pis);mk(cylX(.13,.2,4.05),steel(),pis);mk(box(3.85,4.45,-.32,.32,-.3,.3,.05),dark(),pis);mk(cylZ(.14,-.4,.6).translate(4.15,0,0),steel(),pis);for(const y of[-.5,.36])mk(box(-1.9,1.6,y,y+.14,-.35,.35,.02),steel(0x7d8b96));mk(box(1.4,1.7,-3.2,.5,-.4,-.3,.02),dark());
const rod=bar(.15,M(YEL,.4,.4)),val=grp(),vr=bar(.07,steel()),cr=grp();cr.position.x=CX;
mk(ring(2.35,2.8,-1.45,-1.0,.05),red(),cr);for(let i=0;i<6;i++){const g=mk(box(.2,2.4,-.12,.12,-1.32,-1.12,.03),red(),cr);g.rotation.z=i*PI/3}mk(cylZ(.25,-2.4,.1),steel(),cr);mk(ex(poly([[-.4,-.4],[CR+.3,-.28],[CR+.3,.28],[-.4,.4]]),-.2,.1,.05),steel(0x6f7d88),cr);mk(cylZ(.72,-.7,-.5).translate(0,-.42,0),M(YEL,.4,.4),cr);mk(cylZ(.17,0,.65).translate(CR,0,0),M(HOT,.3,.35),cr);
// D-shaped slide valve: two feet and a cavity
const V=M(HOT,.2,.4);mk(box(-1.02,-.52,0,.3,-.32,.0,.0),V,val);mk(box(.52,1.02,0,.3,-.32,.0,.0),V,val);mk(box(-1.02,1.02,.3,.5,-.32,0,.0),V,val);mk(cylX(.06,1,5.4).translate(0,.4,0),steel(),val);val.position.y=B+.76;
const gM=c=>new T.MeshBasicMaterial({color:c,transparent:true,opacity:.35,depthWrite:false}),gl=new T.Mesh(new T.BoxGeometry(1,2*B,.3),gM(0xd8402f)),gr=new T.Mesh(new T.BoxGeometry(1,2*B,.3),gM(0x3d8fd6));S.add(gl,gr);
const fi=[flow(26,.075),flow(26,.075)],fo=[flow(22,.075),flow(22,.075)];
const TH=t=>t<6.6?-2*PI+PI*2*E(-2.5,6.4,t):t<9.6?PI*E(6.6,9.6,t):t<13?PI+PI*E(9.9,13,t):2*PI+(t<16.8?PI*2*E(13.3,16.8,t):2*PI+(t-16.8)*PI*1.2*E(16.4,18,t));
show({title:'How a steam engine works',dur:23,
 cam:[[0,18,12,28,.2,-.3],[2.6,14,11,27,.2,-.3],[3.8,6,8,24,.2,-.2],[6.2,4,8,23.6,.2,-.2],[7.2,3,7,14,-3,.4],[13,1,7,13.6,-3,.4],[14,4,8,22,.4,-.2],[16.8,8,8,21.6,.4,-.2],[17.6,6,8,17,-1.4,.2],[19.2,8,8,17,-1.4,.2],[20.4,12,10,26,.2,-.2],[23,18,12,27.5,.2,-.3]],
 steps:[[2.9,6.1,'Hot steam takes up lots of space, so it pushes hard'],[6.5,9.6,'Steam enters on the left and pushes the piston right'],[9.9,13,'The valve slides over, so steam now pushes it back'],[13.4,16.5,'A rod and crank turn this push into spinning'],[16.8,19.3,'Used steam leaves through the middle: choo, choo!'],[20.2,99,'Push, switch, push back. Done.']],
 labels:[[3.8,6.1,()=>[pis.position.x,-.4,.1],-300,160,'Piston'],[4.1,6.1,()=>[val.position.x-.7,B+1.1,0],-330,-190,'Slide valve'],[4.4,6.1,[CX+1.7,1.9,-1],220,-120,'Flywheel'],[4.7,6.1,[CY+.2,3.9,.2],270,-20,'Steam pipe'],[7,9.4,[CY,3.2,.3],250,-30,'Hot steam in'],[17,19.2,[CY,B+.55,.1],430,-190,'Used steam out']],
 arrows:[[7,9.4,()=>[pis.position.x-1.3,0,.3],()=>[pis.position.x-.5,0,.3]],[10.3,12.9,()=>[pis.position.x+1.3,0,.3],()=>[pis.position.x+.5,0,.3]]],
 update(t){const a=PI-TH(t),c=Math.cos(a),s=Math.sin(a);cr.rotation.z=a;const px=CX+CR*c-Math.sqrt(ROD*ROD-CR*CR*s*s);const x=px-4.15;pis.position.x=x;rod.set(V3(px,0,.45),V3(CX+CR*c,CR*s,.45));
  const vv=.42*Math.sin(TH(t));val.position.x=CY+vv;vr.set(V3(CY+vv+5.3,B+1.16,0),V3(CX+.42*Math.cos(a-PI/2),.42*Math.sin(a-PI/2),-.42));const op=E(2.7,3.4,t)*(1-E(19.3,20.1,t));fade(front,1-op);
  const L=CY-HL-.33,Rr=CY+HL+.33,lw=x-.24-L,rw=Rr-(x+.24);gl.scale.x=Math.max(.01,lw);gl.position.set(L+lw/2,0,-.17);gr.scale.x=Math.max(.01,rw);gr.position.set(Rr-rw/2,0,-.17);const inL=vv>0;gl.material.color.set(inL?0xe0503a:0x8fa3b5);gr.material.color.set(inL?0x8fa3b5:0xe0503a);gl.visible=gr.visible=op>.3;
  const k=op*clampf(Math.abs(vv)*4),pi=q=>[[CY,4,-.1],[CY,B+1.55,-.1],[CY+q*1.35,B+1.4,-.1],[CY+q*.75,B+.8,-.1],[CY+q*.75,B+.45,-.1],[CY+q*1.9,B+.45,-.1],[CY+q*1.9,B-.1,-.1],[CY+q*1.7,.1,-.1]],po=q=>[[CY+q*1.7,.1,-.1],[CY+q*1.9,B-.1,-.1],[CY+q*1.9,B+.45,-.1],[CY+q*.75,B+.45,-.1],[CY+q*.7,B+.95,-.1],[CY,B+.95,-.1],[CY,B+.5,-.1],[CY,B+.5,-1.2]];
  const ph=TH(t)*.35;[-1,1].forEach((q,i)=>{const on=(q<0)===inL;fi[i].set(pi(q),ph,on?k:0,()=>0xff5a2a);fo[i].set(po(q),ph,on?0:k,()=>0x6d7f90)})},
 events:[[.1,'air',1.4],[2,'air',1.4],[6.6,'air',2.8],[9.7,'clunk'],[10,'air',2.8],[13.2,'clunk'],[13.4,'air',1.6],[15.1,'air',1.6],...[...Array(7)].map((_,i)=>[17+i*.83,'air',.6])]});
