import {fade,T,S,M,steel,red,dark,HOT,YEL,mk,grp,floor,E,mix,box,ex,poly,cylZ,ring,gear,bar,V3,kf,show,decal} from './kit.js';
const PI=Math.PI,m=.42,A=12,B=24,D=(A+B)*m/2,X1=-3.6,X2=X1+D;floor(-6.2);
const g1=grp(),g2=grp();g1.position.x=X1;g2.position.x=X2;
mk(gear(A,m,-.4,.4,.35),red(),g1);mk(gear(B,m,-.4,.4,.35),steel(0xa7b2bb),g2);for(let i=0;i<6;i++){const a=i*PI/3;mk(ring(0,.5,.4,.46,.02).translate(3*Math.cos(a),3*Math.sin(a),0),dark(),g2)}
const hot=mk(ring(0,.17,.42,.5,.02).translate(2.1,0,0),M(YEL,.1,.4),g1),hot2=mk(ring(0,.2,.42,.5,.02).translate(-4.35,0,0),M(HOT,.1,.4),grp(g2));hot2.parent.rotation.z=0;
mk(cylZ(.33,-2.6,1.3),steel(),g1);mk(cylZ(.33,-2.6,.9),steel(),g2);
const hd=grp(g1);mk(box(-.22,1.9,-.2,.2,1.1,1.35,.05),dark(),hd);mk(cylZ(.2,1.3,2.5).translate(1.7,0,0),M(YEL,.1,.5),hd);
const drum=mk(cylZ(.5,.5,1.7),M(YEL,.2,.5),g2);for(const z of[.42,1.7])mk(ring(0,.95,z,z+.12),dark(),g2);for(let i=0;i<5;i++)mk(new T.TorusGeometry(.53,.07,10,36).translate(0,0,.75+i*.15),M(0x8a5a3b,0,.9),g2);
for(const x of[X1,X2])mk(box(x-.35,x+.35,-6.2,.5,-3,-2.6,.05),dark());mk(box(X1-1.5,X2+1.6,-6.2,-5.9,-3.6,-1.9,.05),dark());
const rope=bar(.07,M(0x8a5a3b,0,.9)),w=grp();mk(box(-.75,.75,-1.3,0,-.75,.75,.1),M(0x55697a,.4,.4),w);mk(ring(.12,.24,-.06,.06).translate(0,.2,0),steel(),w);const d=decal('20 kg',1.2,.6,'#fff',150);d.position.set(0,-.65,.78);w.add(d);
const TH=t=>kf([[0,0],[3,PI*.6],[6.2,PI*.6],[9.4,PI*1.2],[12.8,PI*1.9],[19,PI*3.9],[23.5,PI*4.5]],t);
show({title:'How gears work',dur:22.5,
 cam:[[0,18,14,29,.6,-1.2],[2.6,14,12,27,.6,-1.2],[3.8,6,10,27.5,.6,-.4],[6.2,4,10,27,.6,-.4],[7.2,5,14,10,X1+2.7,0],[9.4,3,14,9.4,X1+2.7,0],[10.4,3,8,25,.4,.3],[12.8,1,8,24.6,.4,.3],[13.8,8,10,26,.6,-.6],[19,3,10,25.4,.6,-.6],[20.2,14,13,27,.6,-1.2],[22.5,17,13,26.5,.6,-1.2]],
 steps:[[2.9,6.1,'Gears are wheels with teeth that fit into each other'],[6.6,9.6,'Each tooth pushes the next one, so nothing slips'],[10,12.8,'Gears that touch always turn in opposite directions'],[13.4,16,'12 teeth drive 24: two turns here make one turn there'],[16.3,19.2,'Half the speed gives double the turning force'],[20,99,'Mesh, turn, trade speed for force. Done.']],
 labels:[[3.8,6.1,[X1-1,1.6,.4],-250,-130,'Small gear: 12 teeth'],[4.1,6.1,[X2+1.5,3.4,.4],330,-70,'Big gear: 24 teeth'],[4.4,6.1,[X1+.3,-.2,1.3],-330,170,'Handle'],[14,19,t=>[X2+1.2,w.position.y-.6,1.8],300,60,'Heavy load goes up']],
 arrows:[[10.2,12.8,[X1-1.5,3.2,.5],[X1+1.3,3.2,.5]],[10.2,12.8,[X2+1.6,5.75,.5],[X2-1.6,5.75,.5]]],
 update(t){const a=-TH(t);g1.rotation.z=a;g2.rotation.z=-a*A/B+PI+PI/B;const y=-4.3-a*A/B*.5;rope.set(V3(X2+.53,0,1.1),V3(X2+.53,y+.3,1.1));w.position.set(X2+.53,y,1.1);fade(hd,1-E(6.2,6.9,t)*(1-E(9.6,10.2,t)));const h=E(6.4,7,t)*(1-E(9.6,10.2,t));hot.visible=hot2.visible=true},
 events:[...[...Array(26)].map((_,i)=>[.3+i*.1,'tick']),...[...Array(8)].map((_,i)=>[6.7+i*.32,'tick']),[10,'gear',2.4],[13.4,'gear',2.8],[16.4,'gear',2.8]]});
