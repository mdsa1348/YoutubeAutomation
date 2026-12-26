import {T,S,M,steel,red,dark,HOT,YEL,BLU,mk,grp,floor,E,mix,box,ex,poly,gear,cyl,cylX,ring,bar,V3,kf,show,fade} from './kit.js';
// car seen from the front-top. x = left-right, z = towards the front of the car
const PI=Math.PI,m=.13,N=10,r=N*m/2,KX=4.6,AL=1.15;floor(-1.75);
const rack=grp();{const p=[[-3,-.18]],P=PI*m,h=.95*m;for(let i=-11;i<=11;i++){const x=i*P;p.push([x-P*.25-h*.36,-1.2*m+.18*0],[x-P*.25+h*.36-.0,h],[x+P*.25-h*.36,h],[x+P*.25+h*.36,-1.2*m])}const q=[[-2.9,-.42],[2.9,-.42],[2.9,-1.2*m],...p.slice(1).reverse(),[-2.9,-1.2*m]];
 mk(ex(poly(q),-.22,.22).rotateX(-PI/2).scale(1,1,-1),M(HOT,.3,.35),rack);for(const s of[-1,1])mk(new T.SphereGeometry(.2,20,16).translate(s*3,0,-.25*-1),steel(),rack)}
// teeth face -z after the flip; pinion sits there
const pin=grp();pin.position.set(0,0,-r-0);const pg=mk(gear(N,m,-.3,.3,.08).rotateX(-PI/2),red(),pin);
const RZ=0;const house=grp();mk(box(-2.5,2.5,-.36,.36,-1.25,.62,.1),M(0x8d9aa5,.5,.4),house);
const col=grp(pin);mk(cyl(.12,.2,1.7),steel(),col);const joint=mk(new T.SphereGeometry(.24,20,16),dark(),pin);joint.position.y=1.7;
const AX=V3(0,1,-1.35).normalize(),Q=new T.Quaternion().setFromUnitVectors(V3(0,1,0),AX),wheelG=grp();wheelG.position.set(0,1.7,-r);const sw=grp(wheelG);mk(cyl(.12,0,3.3),steel(),sw);{const w=grp(sw);w.position.y=3.3;mk(new T.TorusGeometry(1.25,.13,16,60).rotateX(PI/2),dark(),w);mk(cyl(.36,-.1,.14),red(),w);for(const a of[0,PI,PI*1.5]){const b=mk(box(.2,1.2,-.1,.1,-.05,.05,.02).rotateX(PI/2),dark(),w);b.rotation.y=-a}mk(new T.SphereGeometry(.17,16,12).translate(0,0,1.25).rotateY(PI),M(HOT,.1,.5),w)}
const wh=[-1,1].map(s=>{const k=grp();k.position.set(s*KX,0,-1.0);const w=grp(k);w.position.x=s*.55;const g=grp(w);mk(ring(.95,1.6,-.42,.42,.12).rotateY(PI/2),dark(),g);mk(ring(0,.95,-.25,.3,.04).rotateY(PI/2*s),steel(0xc3ccd3),g);for(let i=0;i<5;i++)mk(ring(0,.17,.3,.36,.02).translate(.55*Math.cos(i*1.257),.55*Math.sin(i*1.257),0).rotateY(PI/2*s),dark(),g);mk(cyl(.17,-.7,.7),steel(),k);mk(box(-.13,.13,-.12,.12,-.1,AL,.03),M(YEL,.3,.4),k);mk(new T.SphereGeometry(.18,18,14).translate(0,0,AL),steel(),k);return{s,k,g}});
mk(box(-4.6,4.6,-.75,-.55,-1.25,-.75,.05),dark());
const tie=[bar(.09,steel(0x7d8b96)),bar(.09,steel(0x7d8b96))];
const TH=t=>kf([[0,0],[1.4,-1.2],[2.8,0],[6.6,0],[9.4,2.4],[10,2.4],[12.6,-2.4],[13.6,-2.4],[16,2.4],[17,2.4],[19.2,-2.2],[20.6,0],[23,0]],t);
const car=grp();
show({title:'How car steering works',dur:22.5,
 cam:[[0,24,32,31,0,.6,-1],[2.6,18,30,30,0,.6,-1],[3.8,8,34,24,0,.9,-1],[6.2,5,34,23.6,0,.9,-1],[7,32,36,16,.3,1.5,-1.4],[9.7,26,36,15.6,.3,1.5,-1.4],[10.8,14,56,8.5,0,0,-.2],[12.9,10,56,8.2,0,0,-.2],[13.8,8,55,15,2.4,0,0],[16.4,4,55,14.6,2.4,0,0],[17.2,2,58,24,0,0,-1],[19.2,0,58,23.6,0,0,-1],[20.4,18,32,27,0,.8,-1],[22.5,22,32,26.6,0,.8,-1]],
 steps:[[2.9,6.1,'Your hands turn a wheel, but the car needs a sideways push'],[6.6,9.8,'The steering wheel turns a small gear, the pinion'],[10.2,13,'Its teeth push a toothed bar, the rack, left or right'],[13.5,16.6,'The rack pushes rods that swing the wheels'],[17,19.4,'Both front wheels turn together, and so does the car'],[20.2,99,'Turn, slide, swing. Done.']],
 labels:[[3.8,6.1,()=>wheelG.localToWorld(V3(1,3.3,.6)),330,-60,'Steering wheel'],[4.1,6.1,[1.8,.3,.3],280,190,'Rack inside'],[4.4,6.1,[-3.9,0,0],-60,-260,'Rod'],[7.2,9.7,[0,.2,-.5],-330,60,'Pinion'],[10.6,12.9,()=>[1.2+rack.position.x,.2,0],330,150,'Rack'],[10.9,12.9,[.3,.3,-.8],380,-60,'Pinion'],[14,16.4,()=>wh[1].k.localToWorld(V3(0,.1,.6)),-260,-190,'Steering arm']],
 arrows:[[10.4,12.6,[1.2,.2,.75],[-.6,.2,.75]],[14,16.2,[1.6,.3,.9],[2.9,.3,.9]]],
 update(t){const a=TH(t);pin.rotation.y=a;const d=a*r;rack.position.set(d,0,0);wheelG.quaternion.copy(Q);sw.rotation.y=a;for(const{s,k} of wh){const ph=Math.asin(Math.max(-.9,Math.min(.9,d/AL)));k.rotation.y=ph;k.updateMatrixWorld();tie[s<0?0:1].set(V3(s*3+d,0,.25),k.localToWorld(V3(0,0,AL)))}
  fade(house,1-E(6.2,6.9,t)*(1-E(19.6,20.4,t)))},
 events:[[.3,'slide',2.4],[6.7,'gear',2.7],[10.1,'gear',2.4],[13.7,'slide',2.2],[17.1,'slide',2]]});
