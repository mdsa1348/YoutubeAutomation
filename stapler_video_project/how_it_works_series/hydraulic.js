import {T,S,M,steel,red,dark,HOT,YEL,mk,grp,floor,E,mix,box,rev,cyl,cylZ,bar,V3,kf,lin,show,flow,orange,clear,fade,pipe,decal,win,ring,clampf} from './kit.js';
const PI=Math.PI,XS=-2.6,XB=2.4,rs=.5,rb=1.5;floor(-1.9);const wall=steel(0xb4bec6),oil=()=>M(HOT,.05,.3);
const cylp=(r,x,top)=>{const g=grp();g.position.x=x;mk(rev([[r,-.55],[r+.22,-.55],[r+.22,top],[r,top]],'back'),wall,g);mk(rev([[.2,-.8],[r+.22,-.8],[r+.22,-.55],[.2,-.55]],'back'),wall,g);return g};cylp(rs,XS,1.6);cylp(rb,XB,2.4);
const front=grp();for(const[r,x,top]of[[rs,XS,1.6],[rb,XB,2.4]])mk(rev([[r,-.8],[r+.22,-.8],[r+.22,top],[r,top]],'front').translate(x,0,0),red(),front);
mk(box(-6.8,4.6,-1.9,-1.62,-1.7,1.7,.06),dark());mk(box(-6.6,-4.4,-1.6,.9,-1.2,0,.05),dark());const tankF=grp();mk(box(-6.6,-4.4,-1.6,.9,.02,1.2,.05),dark(),tankF);const tankO=mk(box(-6.45,-4.55,-1.5,1,-.02,.06,0),oil());tankO.scale.y=1;
const P1=[[-4.45,-1.2,0],[-3.4,-1.2,0],[XS,-1.2,0],[XS,-.8,0]],P2=[[XS,-.8,0],[XS,-1.2,0],[0,-1.2,0],[XB,-1.2,0],[XB,-.8,0]];
for(const x of[[-4.45,XS-.18],[XS+.18,XB]]){mk(box(x[0],x[1],-1.36,-1.04,-.2,.0,.0),oil())}mk(box(XS-.2,XS+.2,-1.36,-.55,-.2,0,0),oil());mk(box(XB-.2,XB+.2,-1.36,-.55,-.2,0,0),oil());
mk(box(-4.6,XB+.6,-1.6,-1.36,-.45,.05,.01),wall);mk(box(-4.6,XS-.2,-1.04,-.82,-.45,.05,.01),wall);mk(box(XS+.2,XB-.2,-1.04,-.82,-.45,.05,.01),wall);mk(box(-4.6,XB+.6,-1.6,-.82,-.5,-.21,.01),wall);
const ball=()=>mk(new T.SphereGeometry(.19,24,18),M(YEL,.4,.3)),v1=ball(),v2=ball();for(const x of[-3.55,-1.0])for(const y of[-1.38,-1.02])mk(box(x-.28,x-.12,y-.06+(y>-1.2?-.0:.06),y+.06+(y>-1.2?0:.06),-.2,.06,0),steel(0x55697a));
const ps=grp(),pb=grp();ps.position.x=XS;pb.position.x=XB;mk(cyl(rs-.02,0,.5),steel(0xe3e8eb),ps);mk(cyl(.2,.5,2.7),steel(),ps);mk(cyl(rb-.02,0,.6),steel(0xe3e8eb),pb);mk(cyl(.75,.6,2.7),steel(),pb);mk(cyl(1.7,2.7,2.95),dark(),pb);
const load=grp(pb);load.position.y=2.95;mk(box(-1.7,1.7,0,1.9,-1.2,1.2,.12),M(0x55697a,.3,.45),load);const dd=decal('900 kg',2.4,.9,'#fff',120);dd.position.set(0,.95,1.24);load.add(dd);
const os=mk(cyl(rs-.03,0,1),oil()),ob=mk(cyl(rb-.03,0,1),oil());os.position.set(XS,-.55,0);ob.position.set(XB,-.55,0);
mk(box(XS-1.55,XS-1.25,-.8,3.1,-.55,-.3,.03),dark());const lever=grp();lever.position.set(XS-1.4,3,0);mk(box(-.2,4,-.16,.16,-.2,.2,.05),M(YEL,.2,.4),lever);mk(cylZ(.14,-.5,.3),steel(),lever);const link=bar(.1,steel());
const f1=flow(5,.1),f2=flow(9,.1);
// strokes: +1 = small piston down
const K=[[0,0],[.6,0],[6.6,0],[9.6,1],[10.6,1],[13,0],[13.6,0],[14.4,1],[15,0],[15.8,1],[16.4,0],[17.2,1],[17.8,0],[18.6,1],[24,1]],down=t=>{let s=0;for(let i=0;i<K.length-1;i++)if(K[i+1][1]>K[i][1])s+=E(K[i][0],K[i+1][0],t);return s},ST=1.1;
show({title:'How a hydraulic jack works',dur:22.5,
 cam:[[0,20,10,27,-.6,1.8],[2.6,15,9,26,-.6,1.8],[3.8,6,8,23,-.8,1.6],[6.2,4,8,22.6,-.8,1.6],[7.2,3,9,16.5,-.4,.6],[9.8,2,9,16,-.4,.6],[10.8,2,9,12,-3,.1],[13.2,1,9,11.6,-3,.1],[14.2,6,8,21,-.6,1.5],[19.2,3,8,20.6,-.6,1.5],[20.4,16,10,26,-.6,1.8],[22.5,19,10,25.6,-.6,1.8]],
 steps:[[2.9,6.1,'Oil cannot be squeezed, so it passes a push along'],[6.6,9.8,'Push the lever: the small piston forces oil across'],[10.3,13.2,'Lift it: one valve shuts, and new oil comes in'],[13.7,16.3,'Every stroke lifts the big piston a little'],[16.6,19.4,'It has 9 times the area, so it lifts 9 times the push'],[20.2,99,'Pump, push, lift. Done.']],
 labels:[[3.8,6.1,[XS,.6,.5],-300,-330,'Small piston'],[4.1,6.1,[XB+1.2,.6,.9],350,10,'Big piston'],[4.4,6.1,[-5.5,.3,.3],-150,-150,'Oil tank'],[4.7,6.1,[-1,-1.2,.1],60,-230,'One-way valve'],[10.8,13,[-3.5,-1.2,.2],-60,-260,'Opens'],[10.8,13,[-.93,-1.2,.2],260,-230,'Closed']],
 arrows:[[6.8,9.6,t=>lever.localToWorld(V3(3.3,0,0)).add(V3(0,1.7,0)),t=>lever.localToWorld(V3(3.3,0,0)).add(V3(0,.6,0))],[16.8,19.4,[XB+2.5,1.6,0],[XB+2.5,3.2,0]]],
 update(t){const x=kf(K,t),v=(kf(K,t+.03)-kf(K,t-.03))/.06,dn=clampf(v*4),up=clampf(-v*4),y=.95-ST*x,h=down(t)*ST/9;ps.position.y=y;os.scale.y=y+.55;pb.position.y=-.35+h;ob.scale.y=.2+h;lever.rotation.z=Math.atan2(y+2.6-3,1.4);link.visible=false;
  v1.position.set(-3.32+up*.14-.03,-1.2,-.02);v2.position.set(-.78+dn*.16-.03,-1.2,-.02);f1.set([[-4.4,-1.2,.06],[XS,-1.2,.06],[XS,-.4,.3]],-x*1.2,up);f2.set([[XS,-.5,.3],[XS,-1.2,.06],[XB,-1.2,.06],[XB,-.5,.3]],x*1.3,dn);const o=E(2.7,3.4,t)*(1-E(19.6,20.3,t));fade(front,1-o);fade(tankF,1-o)},
 events:[[6.7,'slide',2.8],[9.5,'clunk'],[10.7,'gulp'],[11.6,'gulp'],[12.9,'click'],...[13.7,15.1,16.5,17.9].flatMap(x=>[[x,'air',.7],[x+.7,'clunk']])]});
