import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,ex,poly,plate,cylX,cylZ,ring,bar,V3,kf,show} from './kit.js';
const PI=Math.PI,LN=2.9,BY=-3.5;floor(-4);
mk(box(-1.5,1.5,-4,-3.8,-1,1,.05),dark());for(const z of[-.75,.55])mk(box(-.6,.6,-3.9,-3.3,z,z+.2,.04),dark());
const arm=z=>{const g=grp();mk(plate([[-.28,-.3],[.28,-.3],[.28,LN+.3],[-.28,LN+.3]],[[0,0,.12],[0,LN,.12]],z,z+.14,.03),red(),g);return g};
const arms=[];for(const s of[-1,1])for(const u of[0,1])for(const z of[-.5,.36]){const a=arm(z+(u?.0:0)+(s>0?.0:.16)*(z<0?1:-1));arms.push({a,s,u})}
const top=grp();mk(box(-1.05,1.05,.25,.45,-.85,.85,.05),dark(),top);for(const z of[-.75,.55])mk(box(-.5,.5,-.3,.3,z,z+.2,.04),dark(),top);for(const x of[-.8,0,.8])mk(box(x-.12,x+.12,.45,.55,-.8,.8,.02),dark(),top);
const nuts=[-1,1].map(()=>{const g=grp();mk(cylZ(.36,-.8,.8),M(HOT,.3,.35),g);return g});const pins=[0,1].map(()=>mk(cylZ(.13,-.85,.85),steel()));
const screw=grp();const thr=grp(screw);mk(cylX(.13,-4.4,4.4),steel(),thr);{const p=[];for(let i=0;i<=44*12;i++){const a=i/12*2*PI;p.push(V3(-4.4+i/(44*12)*8.8,.14*Math.cos(a),.14*Math.sin(a)))}mk(new T.TubeGeometry(new T.CatmullRomCurve3(p),44*14,.045,6),steel(0x6f7d88),thr)}
const crank=grp(screw);mk(box(4.4,4.6,-.12,1.3,-.12,.12,.03),dark(),crank);mk(cylX(.14,4.5,5.8).translate(0,1.15,0),M(YEL,.1,.5),crank);
const car=grp();mk(box(-7.5,1.4,.55,1.05,-1.9,.6,.08),M(0x3f4c57,.3,.5),car);{const s=new T.Shape;s.moveTo(-7.5,1);s.lineTo(-7.5,2.8);s.lineTo(-6.6,3);s.lineTo(1.9,3);s.lineTo(1.9,1);s.lineTo(-1.6,1);s.absarc(-3.6,.3,1.95,.35,PI-.35,false);s.lineTo(-7.5,1);mk(ex(s,-2.6,-.9,.1),M(BLU,.35,.3),car)}
const wh=grp(car);wh.position.set(-3.6,.2,-1);mk(ring(1,1.65,-.5,.5,.12),dark(),wh);mk(ring(0,1,-.3,.32,.04),steel(0xc3ccd3),wh);for(let i=0;i<5;i++)mk(ring(0,.17,.32,.4,.02).translate(.5*Math.cos(i*1.257),.5*Math.sin(i*1.257),0),dark(),wh);
const TH=t=>kf([[0,.42],[6.6,.42],[9.6,.55],[10.3,.55],[13.2,.74],[14,.74],[19,1.02],[23,1.02]],t);
show({title:'How a car jack works',dur:22.5,
 cam:[[0,24,12,29,-1,-.6],[2.6,18,10,28,-1,-.6],[3.8,14,9,21,0,-1],[6.2,11,9,20.6,0,-1],[7.2,38,14,14,1.6,-1.6],[9.8,34,14,13.6,1.6,-1.6],[10.8,8,8,16.5,0,-1.4],[13.4,5,8,16,0,-1.2],[14.4,20,8,26,-1,-.4],[19.2,14,8,26,-1,0],[20.4,24,12,28.5,-1,-.4],[22.5,27,12,28,-1,-.4]],
 steps:[[2.9,6.1,'Four arms make a diamond, with a long screw in the middle'],[6.6,9.8,'Turn the handle, and the screw turns'],[10.2,13.4,'The screw pulls the two sides together'],[13.9,16.4,'A narrower diamond is a taller one, so the car goes up'],[16.7,19.4,'Many easy turns lift a heavy car a little'],[20.2,99,'Turn, squeeze, lift. Done.']],
 labels:[[3.8,6.1,()=>[-1.4,top.position.y-1,.5],-330,-10,'Arms'],[4.1,6.1,()=>[1.4,nuts[0].position.y,.2],100,220,'Screw'],[4.4,6.1,()=>nuts[1].position.clone().add(V3(0,0,.8)),330,-130,'Nut'],[4.7,6.1,[0,-3.9,1],-330,30,'Base']],
 arrows:[[10.4,13.3,()=>[-5.1,nuts[0].position.y-.9,.8],()=>[-3.6,nuts[0].position.y-.9,.8]],[10.4,13.3,()=>[4.9,nuts[0].position.y-.9,.8],()=>[3.4,nuts[0].position.y-.9,.8]],[14,19.2,()=>[2.6,top.position.y+.3,0],()=>[2.6,top.position.y+1.8,0]]],
 update(t){const a=TH(t),x=LN*Math.cos(a),y=LN*Math.sin(a),my=BY+y,ty=BY+2*y;for(const{a:g,s,u}of arms){g.position.set(0,u?ty:BY,0);g.rotation.z=u?(s>0?-(PI/2+a):PI/2+a):(s>0?-(PI/2-a):PI/2-a)}nuts[0].position.set(-x,my,0);nuts[1].position.set(x,my,0);pins[0].position.y=BY;pins[1].position.y=ty;top.position.y=ty;screw.position.y=my;const turn=(LN*Math.cos(.42)-x)*2*PI*3.2;thr.rotation.x=crank.rotation.x=-turn;car.position.y=ty-.0;wh.position.y=.2},
 events:[[6.7,'gear',2.8],[10.4,'gear',2.8],[14,'gear',2.4],[16.6,'gear',2.4],[19,'clunk']]});
