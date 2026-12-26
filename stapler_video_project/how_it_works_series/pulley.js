import {T,S,M,steel,red,dark,HOT,YEL,mk,grp,floor,E,mix,box,ex,poly,rev,cylZ,ring,bar,V3,kf,show,decal,flow} from './kit.js';
const PI=Math.PI,R=.95,FY=3.2,rope=M(0xc99a63,0,.85),FX=2*R;floor(-5.2);
mk(box(-3.4,5.4,5,5.6,-.5,.5,.06),M(0x8a5a3b,0,.7));for(const x of[-3.2,5.2])mk(box(x-.25,x+.25,-5.2,5,-.35,.35,.05),M(0x8a5a3b,0,.7));
const wheel=(c)=>{const g=grp();mk(rev([[.15,-.2],[R+.22,-.2],[R+.22,-.13],[R-.03,-.04],[R-.03,.04],[R+.22,.13],[R+.22,.2],[.15,.2]]).rotateX(PI/2),c,g);for(let i=0;i<5;i++)mk(ring(0,.15,.2,.23,.01).translate(.6*Math.cos(i*1.257),.6*Math.sin(i*1.257),0),dark(),g);return g};
const w1=wheel(red()),w2=wheel(M(YEL,.2,.4));w1.position.set(FX,FY,0);
const block=(s,len)=>{const g=grp();for(const z of[-.36,.28])mk(ex(poly([[-.3,-.35*s],[.3,-.35*s],[.22,len*s],[-.22,len*s]]),z,z+.08,.02),steel(),g);mk(cylZ(.13,-.42,.42),steel(),g);return g};
const b1=block(1,1.85);b1.position.set(FX,FY,0);const b2=block(-1,1.7);
const load=grp();mk(box(-1.3,1.3,-1.9,0,-.9,.9,.1),M(0x55697a,.3,.45),load);mk(ring(.14,.28,-.07,.07).translate(0,.2,0),steel(),load);const d=decal('100 kg',2,.8,'#fff',120);d.position.set(0,-.95,.94);load.add(d);
const r1=bar(.075,rope),r2=bar(.075,rope),r3=bar(.075,rope),arc=()=>new T.TorusGeometry(R,.075,12,40,PI),a1=mk(arc(),rope),a2=mk(arc().rotateZ(PI),rope);a1.position.set(FX,FY,0);mk(ring(.1,.2,-.06,.06).translate(-R,4.85,0),steel());
const grip=grp();mk(cylZ(.16,-.6,.6),M(HOT,.1,.5),grip);const marks=flow(14,.13,HOT);
const PL=t=>kf([[0,0],[6.6,0],[9.4,.5],[10.2,.5],[13,1.4],[13.8,1.4],[16.6,2.5],[23,2.5]],t);
show({title:'How a pulley works',dur:22.5,
 cam:[[0,20,8,27,1,.2],[2.6,15,7,26,1,.2],[3.8,6,5,24,1,.3],[6.2,4,5,23.6,1,.3],[7.2,6,6,15,.2,-.4],[9.6,3,6,14.6,.2,-.2],[10.6,4,5,22,1.2,0],[16.8,-2,5,21.6,1.2,.1],[17.6,0,5,21,1.2,.1],[19.4,0,5,20.8,1.2,.1],[20.4,14,7,26,1,.2],[22.5,17,7,25.6,1,.2]],
 steps:[[2.9,6.1,'One wheel is fixed, and one moves with the load'],[6.6,9.7,'Two ropes hold the load, so each carries only half'],[10.1,13.2,'Pull the rope down, and the load goes up'],[13.6,16.9,'The load rises 1 metre for every 2 metres you pull'],[17.3,19.4,'Pull twice as far, but with half the force'],[20.2,99,'Share, pull, lift. Done.']],
 labels:[[3.8,6.1,[FX+.7,FY+.5,.2],330,-60,'Fixed wheel'],[4.1,6.1,t=>[-.6,w2.position.y+.3,.2],-330,-90,'Moving wheel'],[4.4,6.1,t=>[1.2,load.position.y-.4,.9],330,-60,'Load'],[7,9.5,t=>[-R,w2.position.y+2,0],-230,0,'50 kg'],[7,9.5,t=>[R,w2.position.y+2,0],230,0,'50 kg'],[17.4,19.4,t=>[FX+R,grip.position.y,.5],290,-90,'You pull 50 kg'],[17.4,19.4,t=>[-1.2,load.position.y-1,.9],-290,60,'You lift 100 kg']],
 arrows:[[10.2,16.8,t=>[FX+R+.9,grip.position.y+.9,0],t=>[FX+R+.9,grip.position.y-.5,0]],[10.2,16.8,t=>[-2.1,load.position.y-1.6,0],t=>[-2.1,load.position.y-.5,0],'#3d8fd6']],
 update(t){const h=PL(t),y=-1.25+h;w2.position.set(0,y,0);b2.position.set(0,y,0);a2.position.set(0,y,0);load.position.y=y-1.85;const gy=1.6-2*h;grip.position.set(FX+R,gy-.1,0);r1.set(V3(-R,4.8),V3(-R,y));r2.set(V3(R,y),V3(R,FY));r3.set(V3(FX+R,FY),V3(FX+R,gy));w1.rotation.z=-2*h/R;w2.rotation.z=h/R;
  const p=[];p.push([R,y,0],[R,FY,0]);for(let i=0;i<=12;i++)p.push([FX-R*Math.cos(i*PI/12),FY+R*Math.sin(i*PI/12),0]);p.push([FX+R,gy,0]);const L=(FY-y)+PI*R+(FY-gy);marks.set(p,2*h/L*.9+0*t,E(9.8,10.4,t)*(1-E(16.8,17.3,t))*.9)},
 events:[[6.7,'slide',2.6],[9.4,'clunk'],[10.2,'gear',2.6],[13.9,'gear',2.6],[16.7,'clunk']]});
