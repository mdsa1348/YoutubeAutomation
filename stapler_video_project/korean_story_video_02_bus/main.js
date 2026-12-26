// Colours of the page, in one place
const UI={bg:'#cfe6d8',ink:'#1d2b3a',panel:'#2a2350',pron:'#ffe27a',ko:'#ffffff',gloss:'#c9c3ee',box:'#ffb84d',key:'#6a3fc4'};
const D=window.DATA,cv=document.getElementById('c'),G=cv.getContext('2d');
const pic=document.createElement('canvas');pic.width=1408;pic.height=792;let g=pic.getContext('2d');
const PI=Math.PI,sin=Math.sin,cos=Math.cos,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k,ez=x=>{x=cl(x);return x*x*(3-2*x)};
const back=x=>{x=cl(x);return 1+2.7*(x-1)**3+1.7*(x-1)**2},R=n=>{const x=sin(n*127.1)*43758.5;return x-Math.floor(x)};
const OL='#3b2230';
function S(fill,fn,lw=5,c=g){c.beginPath();fn(c);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=OL;c.lineJoin=c.lineCap='round';c.stroke()}}
const el=(x,y,a,b,r=0,s=0,e=2*PI)=>c=>c.ellipse(x,y,a,b,r,s,e),rr=(x,y,w,h,r)=>c=>c.roundRect(x,y,w,h,r);
function at(x,y,s,r,fn){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);fn();g.restore()}
function ink(w,fn,col=OL){g.beginPath();fn(g);g.lineWidth=w;g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.stroke()}

// ---------- the story: camera, faces and hands for every line (hands are measured from the neck) ----------
const T0=i=>D.lines[i].t0,TS=i=>D.lines[i].s,TE=i=>D.lines[i].e;
const RJ=[[-110,95],[110,95]],RV=[[-195,45],[100,100]],RS=[[-100,100],[100,100]];
const L=[
 {cam:'wide',je:'wide',ve:'wide',j:[[-150,-150],[150,-170]]},
 {cam:'boss',je:'open',ve:'happy',v:[[-195,45],[175,-60]]},
 {cam:'jun',je:'open',ve:'open',j:[[-160,-40],[110,95]]},
 {cam:'boss',je:'open',ve:'happy',v:[[-195,45],[150,-120]]},
 {cam:'jun',je:'open',ve:'open',j:[[-140,-20],[110,95]]},
 {cam:'boss',je:'open',ve:'open',v:[[-195,45],[160,40]]},
 {cam:'two1',je:'happy',ve:'happy',j:[[-215,30],[110,95]]},
 {cam:'wide',je:'happy',ve:'star',v:[[-195,45],[150,-190]]},
 {cam:'jun',je:'open',ve:'open'},
 {cam:'wide',je:'sleep',ve:'open',v:[[-195,45],[165,-50]]},
 {cam:'two2',je:'sleep',ve:'worry',v:[[-100,100],[165,-10]]},
 {cam:'jun',je:'wide',ve:'open',j:[[-150,-60],[150,-60]]},
 {cam:'boss',je:'wide',ve:'open',v:[[-190,-60],[100,100]]},
 {cam:'xjun',je:'wide',ve:'open'},
 {cam:'boss',je:'wide',ve:'worry',v:[[-100,100],[60,20]]},
 {cam:'end',je:'cry',ve:'worry',j:[[-128,-150],[128,-150]]}];
const li=t=>{let i=0;while(i<D.lines.length-1&&t>=T0(i+1))i++;return i};
const STOP1=5200,road=t=>STOP1*ez((t-TS(7)-.6)/(TS(9)-.3-TS(7)-.6))+3600*ez((t-TE(9)-.5)/(T0(10)+.3-TE(9)-.5));
const STOP2=STOP1+3600;

// ---------- faces ----------
function eye(x,y,k,t,seed,side){
 const bl=(t*.31+seed)%1<.035;
 if(k==='happy'||k==='sleep'){const z=k==='sleep';ink(7,c=>c.arc(x,y+(z?-8:10),19,(z?.15:1.15)*PI,(z?.85:1.85)*PI));return}
 if(bl&&k!=='wide'&&k!=='cry'){ink(7,c=>{c.moveTo(x-17,y);c.lineTo(x+17,y)});return}
 if(k==='wide'){S('#fff',el(x,y,28,32),5);S(OL,el(x+2*sin(t*40),y,8,9),0);return}
 S('#2b1f1c',el(x,y,18,25),0);S('#6a4a3a',el(x,y+10,12,11),0);S('#fff',el(x-6,y-9,7,8),0);S('#fff',el(x+7,y+9,3.5,4),0);
 if(k==='star')at(x,y-4,1,t*2,()=>S('#fff',c=>{for(let i=0;i<8;i++){const r=i%2?4:15;c.lineTo(r*cos(i*PI/4),r*sin(i*PI/4))}c.closePath()},0));
 if(k==='sleepy')S('#ffd9b8',c=>{c.moveTo(x-24,y-30);c.lineTo(x+24,y-30);c.lineTo(x+23,y);c.lineTo(x-23,y);c.closePath()},0),ink(6,c=>{c.moveTo(x-22,y);c.lineTo(x+22,y)});
 if(k==='cry')S('#8fd6ff',c=>{c.moveTo(x-9,y+20);c.bezierCurveTo(x-14,y+50,x-14+side*10,y+75,x+side*14-9,y+92);c.lineTo(x+side*14+9,y+92);c.bezierCurveTo(x+10,y+70,x+10,y+40,x+9,y+20);c.closePath()},3);
}
function mouth(x,y,a,k,w=1){
 if(a>.12||k==='wide'||k==='cry'||k==='yawn'){const h=(k==='yawn'?30:k==='wide'||k==='cry'?20:7)+a*28,ww=(24+a*8)*w;
  g.save();S('#7c1f2b',el(x,y+h*.35,ww,h),5);g.beginPath();el(x,y+h*.35,ww-2,h-2)(g);g.clip();S('#ff8f8f',el(x,y+h*1.15,ww*.8,h*.6),0);S('#fff',rr(x-ww*.7,y-h*.8,ww*1.4,h*.35,4),0);g.restore()}
 else if(k==='worry')ink(6,c=>c.arc(x,y+16,17*w,1.2*PI,1.8*PI));
 else if(k==='sleep')S('#7c1f2b',el(x,y,9,8),4);
 else ink(6,c=>c.arc(x,y-12,23*w,.18*PI,.82*PI));
}
function arm(sx,sy,h,side,col,skin,w=44,bend=40){
 const mx=(sx+h[0])/2+side*bend,my=(sy+h[1])/2+30,p=c=>{c.moveTo(sx,sy);c.quadraticCurveTo(mx,my,h[0],h[1])};
 ink(w+10,p);ink(w,p,col);S(skin,el(h[0],h[1],w*.56,w*.56));ink(4,c=>c.arc(h[0]+side*3,h[1],w*.28,-.6,1.2));
}
const SK='#ffd9b8',OR='#ff8a3d';
function jun(x,y,s,t,q){                              // Junho: curly brown hair, orange jacket, headphones round the neck
 const b=sin(t*2.2)*3;
 at(x,y+b,s,0,()=>{
  S('#5c6bc0',rr(-150,10,300,300,50));
  S(OR,c=>{c.moveTo(-58,-22);c.bezierCurveTo(-135,-8,-150,110,-155,330);c.lineTo(155,330);c.bezierCurveTo(150,110,135,-8,58,-22);c.closePath()});
  for(const d of[80,150])ink(4,c=>{c.moveTo(-142,d);c.quadraticCurveTo(0,d+26,142,d)},'#d9662a');
  ink(5,c=>{c.moveTo(0,20);c.lineTo(0,320)});for(const d of[-1,1])ink(24,c=>{c.moveTo(d*82,-8);c.lineTo(d*92,320)}),ink(15,c=>{c.moveTo(d*82,-8);c.lineTo(d*92,320)},'#3f4c97');
  ink(24,c=>c.arc(0,-28,72,.12*PI,.88*PI));ink(14,c=>c.arc(0,-28,72,.12*PI,.88*PI),'#f4f4f8');for(const d of[-1,1])S('#ef4f6b',el(d*72,-2,18,26,d*.3));
 });
 at(x+q.jsh,y-14*s+b+q.jy,s,q.jt,()=>{
  const f=-12,H='#7b4a2c';
  for(const[a,c,r]of[[-112,-190,44],[112,-190,44],[-128,-140,34],[128,-140,34],[-70,-240,50],[70,-240,50],[0,-262,54]])S(H,el(a,c,r,r));
  S(SK,el(-126,-100,19,24));S(SK,el(126,-100,19,24));
  S(SK,c=>{c.moveTo(-120,-160);c.bezierCurveTo(-134,-60,-84,4,0,6);c.bezierCurveTo(84,4,134,-60,120,-160);c.bezierCurveTo(90,-245,-90,-245,-120,-160)});
  S(H,el(0,-218,112,44),0);for(const[a,c,r]of[[-98,-184,33],[-50,-196,38],[4,-192,36],[56,-198,38],[100,-184,32]]){S(H,el(a,c,r,r),0);ink(5,g2=>g2.arc(a,c,r,.12*PI,.88*PI))}
  ink(8,c=>c.arc(-20,-238,48,1.15*PI,1.5*PI),'#a86d45');ink(7,c=>{c.moveTo(6,-312);c.quadraticCurveTo(12,-345,38,-340)});
  g.globalAlpha=.5;for(const d of[-1,1])S('#ff9a8f',el(f+d*80,-56,22,13),0);g.globalAlpha=1;
  for(const d of[-1,1])for(let k=0;k<3;k++)S('#d99a6c',el(f+d*80+(k-1)*11,-60+(k%2)*8,3,3),0);
  const up=q.je==='wide'||q.je==='cry'?-10:0;for(const d of[-1,1])ink(9,c=>{c.moveTo(f+d*30,-139+up-(q.je==='cry'?8:0));c.quadraticCurveTo(f+d*50,-149+up,f+d*70,-137+up)},'#5c3520');
  eye(f-48,-96,q.je,t,.1,-1);eye(f+48,-96,q.je,t,.1,1);ink(4,c=>c.arc(f-4,-64,7,.1*PI,.8*PI));
  mouth(f,-38,q.jamp,q.yawn?'yawn':q.je);
  if(q.je==='sleep'&&q.bub){const r=20+16*sin(t*2.6);S('rgba(170,225,255,.75)',el(f+16+r*.7,-56+r*.6,r,r),4);S('#fff',el(f+10+r*.7,-62+r*.5,5,7),0)}
 });
}
function boss(x,y,t,q){                               // driver: navy cap, short hair, white shirt, red tie
 const b=sin(t*2+1)*3,H='#33283a',N='#2f4f8f',sk='#f7cba4';
 at(x,y+b,1,0,()=>{
  S('#f7f9ff',c=>{c.moveTo(-58,-20);c.bezierCurveTo(-135,-4,-148,110,-155,330);c.lineTo(155,330);c.bezierCurveTo(148,110,135,-4,58,-20);c.closePath()});
  for(const d of[-1,1])S(N,c=>{c.moveTo(d*48,-20);c.lineTo(d*112,8);c.lineTo(d*122,330);c.lineTo(d*4,330);c.lineTo(d*4,110);c.closePath()});
  S('#e2474b',c=>{c.moveTo(-15,12);c.lineTo(15,12);c.lineTo(9,38);c.lineTo(20,104);c.lineTo(0,126);c.lineTo(-20,104);c.lineTo(-9,38);c.closePath()});
  S('#ffd34d',rr(62,70,42,16,5),4);
 });
 at(x,y-12+b,1,q.vt,()=>{const f=12;
  S(H,c=>{c.moveTo(-134,-170);c.bezierCurveTo(-162,-60,-152,10,-104,16);c.lineTo(104,16);c.bezierCurveTo(152,10,162,-60,134,-170);c.closePath()});
  S(sk,c=>{c.moveTo(-114,-170);c.bezierCurveTo(-126,-60,-80,4,0,6);c.bezierCurveTo(80,4,126,-60,114,-170);c.closePath()});
  S(H,c=>{c.moveTo(-120,-186);c.lineTo(120,-186);c.lineTo(120,-140);c.quadraticCurveTo(70,-150,44,-176);c.quadraticCurveTo(-20,-134,-120,-130);c.closePath()});
  S(N,c=>{c.moveTo(-134,-206);c.bezierCurveTo(-175,-300,-80,-318,0,-318);c.bezierCurveTo(80,-318,175,-300,134,-206);c.closePath()});
  S('#22386b',c=>{c.moveTo(-134,-216);c.quadraticCurveTo(0,-240,134,-216);c.lineTo(134,-184);c.quadraticCurveTo(0,-206,-134,-184);c.closePath()});
  S('#1b2a50',c=>{c.moveTo(-104,-190);c.quadraticCurveTo(f,-212,128,-190);c.quadraticCurveTo(90,-156,f,-158);c.quadraticCurveTo(-70,-158,-104,-190)});
  S('#ffd34d',el(f,-256,24,24));star4(f,-256,15,'#fff');
  g.globalAlpha=.45;for(const d of[-1,1])S('#ff8f8f',el(f+d*78,-54,21,12),0);g.globalAlpha=1;
  const w=q.ve==='worry'?9:0;for(const d of[-1,1])ink(6,c=>{c.moveTo(f+d*30,-137-w);c.quadraticCurveTo(f+d*48,-146,f+d*68,-134+w*.5)},H);
  const e=q.ve==='worry'?'open':q.ve;eye(f-46,-96,e,t,.6,-1);eye(f+46,-96,e,t,.6,1);
  if(e==='open')for(const d of[-1,1])ink(5,c=>{c.moveTo(f+d*62,-112);c.lineTo(f+d*74,-120)});
  ink(4,c=>c.arc(f+4,-64,6,.2*PI,.9*PI));mouth(f,-38,q.vamp,q.ve,.9);
 });
}
const star4=(x,y,r,col='#fff3b0')=>S(col,c=>{for(let i=0;i<8;i++){const q=i%2?r*.3:r;c.lineTo(x+q*cos(i*PI/4),y+q*sin(i*PI/4))}c.closePath()},0);

// ---------- the bus and the city outside ----------
const layer=(w,h,fn)=>{const o=g,c=document.createElement('canvas');c.width=w;c.height=h;g=c.getContext('2d');fn();g=o;return c};
let SKY,CITY,FAR,BUS;const WIN=[[-150,320],[215,330],[590,330],[965,330],[1340,420]];
function background(){
 SKY=[['#7cc8f2','#e4f6ff'],['#ff9a6b','#ffe0a3'],['#141a45','#46407f']].map((c,k)=>layer(2000,620,()=>{const q=g.createLinearGradient(0,0,0,620);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fillRect(0,0,2000,620);
  if(k===2){for(let i=0;i<60;i++)star4(R(i)*2000,150+R(i+80)*260,3+R(i+5)*5);S('#fff2b8',el(1010,255,44,44),0);S('#232652',el(1030,243,40,40),0)}
  else for(let i=0;i<7;i++)for(let a=0;a<4;a++)S(k?'#fff0d0':'#fff',el(120+i*300+a*38,220+R(i)*110-(a%3?16:0),36,24),0)}));
 const blocks=(cols,h0,n,lit)=>layer(1800,620,()=>{for(let i=0;i<n;i++){const w=1800/n,h=h0+R(i+n)*150;S(cols[i%cols.length],rr(i*w+4,620-h,w-10,h+20,6),4);for(let a=0;a<3;a++)for(let b=0;b<7;b++)if(620-h+20+b*42<600)S(lit&&R(i*37+a*5+b)>.35?'#ffe08a':lit?'#3b3766':'#eaf6ff',rr(i*w+20+a*(w-50)/3,640-h+b*42,(w-50)/3-10,24,3),0)}});
 FAR=[blocks(['#a9cbe0','#b9d6e8'],250,12,0),blocks(['#2e2d62','#37336d'],250,12,1)];
 CITY=[blocks(['#f2b880','#8fc7a4','#ef9a9a','#9db4e8','#f5d77f'],170,9,0),blocks(['#54406f','#3f4a7d','#5b3f66','#3b4574','#64506b'],170,9,1)];
 BUS=layer(2000,1160,()=>{g.translate(200,130);S('#f4ecd8',rr(-200,-130,2000,1160,0),0);S('#e2d6ba',rr(-200,-130,2000,215,0),0);ink(5,c=>{c.moveTo(-200,88);c.lineTo(1800,88)});
  for(let i=0;i<9;i++)S('#fffdf0',rr(-160+i*220,-10,170,30,14),4);
  S('#7fb7a8',rr(-200,560,2000,600,0),0);ink(5,c=>{c.moveTo(-200,560);c.lineTo(1800,560)});
  for(const[x,w]of WIN){S('#58606e',rr(x-14,136,w+28,390,34));g.globalCompositeOperation='destination-out';g.beginPath();g.roundRect(x,150,w,362,24);g.fill();g.globalCompositeOperation='source-over';ink(5,c=>c.roundRect(x,150,w,362,24))}
  ink(18,c=>{c.moveTo(-200,112);c.lineTo(1800,112)});ink(10,c=>{c.moveTo(-200,112);c.lineTo(1800,112)},'#ffc93c')});
}
function outside(t){
 const p=road(t),tod=t<TE(8)?0:t<TS(9)?ez((t-TE(8)-.4)/(TS(9)-TE(8)-.4)):1+ez((t-TE(9)-.4)/(T0(10)-TE(9)-.4)),n=ez(tod-1);
 g.drawImage(SKY[0],-200,0);g.globalAlpha=cl(tod);g.drawImage(SKY[1],-200,0);g.globalAlpha=n;g.drawImage(SKY[2],-200,0);g.globalAlpha=1;
 for(const[A,k]of[[FAR,.3],[CITY,1]]){const o=(p*k)%1800;
  for(const x of[o-1800-200,o-200]){g.globalAlpha=1;g.drawImage(A[0],x,0);g.globalAlpha=n;g.drawImage(A[1],x,0)}g.globalAlpha=1}
 for(const[at0,x,s,c]of[[STOP1,750,'서울역','#2f9e62'],[STOP2,375,'종점','#d8412f']]){const X=x+p-at0;if(X>-400&&X<2000){S('#8b93a3',rr(X-9,300,18,300,4));S(c,rr(X-125,222,250,120,16),6);S(null,rr(X-114,233,228,98,10),0);g.fillStyle='#fff';g.font='76px Jua';g.textAlign='center';g.fillText(s,X,309)}}
 return n;
}
function scene(t){
 const i=li(t),l=D.lines[i],A=L[i],P=L[Math.max(0,i-1)],u=t-l.t0,q=t-l.s,k=i?ez(u/.3):1;
 const am=t<D.story?D.amp[Math.floor(t*30+.5)]||0:0,mv=road(t+.03)-road(t-.03),jig=cl(mv/40)*sin(t*31)*2.5;
 const s={jamp:l.who==='jun'?am:0,vamp:l.who==='boss'?am:0,je:A.je,ve:A.ve,jsh:0,jy:0,jt:sin(t*1.8)*.02,vt:sin(t*1.5+2)*.02,yawn:false,bub:false};
 const Vx=i<10?430:715,Jx=1000,sit=i<7?0:i===7?ez(u/.35):1,Jy=mix(565,600,sit)+jig,Vy=(i<10?590:565)+jig*.6;
 const hand=(a,b,d,j)=>{const m=a||d,n=b||d;return[mix(m[j][0],n[j][0],k),mix(m[j][1],n[j][1],k)]},rv=i<10?RV:RS;
 const jh=[0,1].map(j=>hand(P.j,A.j,RJ,j)),vh=[0,1].map(j=>i===10?[...(A.v||rv)[j]]:hand(P.v,A.v,rv,j));
 if(i===1)vh[1][0]+=sin(t*11)*24;
 if(i===5||i===12)vh[i===5?1:0][1]+=sin(t*9)*5;
 if(i===8){if(q>.1&&t<l.e){s.je='sleepy';s.yawn=q<1.2}if(t>=l.e+.1){s.je='sleep';s.bub=t>l.e+.7}s.jt+=.2*ez((t-l.e)/.7);s.jy=8*ez((t-l.e)/.7);if(q<1.2){const e=ez(u/.4)*(1-ez((q-.9)/.4));jh[0]=[mix(jh[0][0],-70,e),mix(jh[0][1],-15,e)]}}
 if(i===9||i===10&&t<l.on[1]+.25){s.je='sleep';s.bub=true;s.jt=.22+.03*sin(t*2.6);s.jy=8}
 else if(i===10){s.je='wide';s.jy=-34*Math.exp(-(t-l.on[1]-.25)*5)}
 if(i===10)vh[1][0]+=Math.abs(sin(t*10))*16;
 if(i===11&&q>0)s.jt+=.12*sin(t*5);
 if(i===13&&q>0||i===15)s.jsh=sin(t*60)*3.5;
 if(i===15)s.jt=.07*sin(t*9);
 const C={wide:[800,455,1],end:[860,440,1.25],boss:[Vx+(i===12?-70:80),420,1.55],jun:[975,430,1.6],xjun:[985,460,2.15],two1:[745,445,1.3],two2:[865,440,1.4]}[A.cam],full=l.t1-l.t0,z=C[2]*(1+.05*u/full),sh=i===13&&q>0?6*(1-cl(q/1)):i===7&&q>.5?5*Math.exp(-(q-.5)*3):0;
 g.setTransform(1,0,0,1,0,0);g.save();g.translate(704+sin(t*80)*sh,396+cos(t*73)*sh);g.scale(z*.88,z*.88);g.translate(-C[0],-C[1]);
 const n=outside(t);
 if(i<2){const e=i?1:cl((t+.1)/(l.t1)),x=mix(1560,1080,e)+(i?-60*ez(u):0);const r={...s,je:i?'open':'wide',jt:-.12};jun(x,440-Math.abs(sin(t*9))*42,.8,t,r);
  arm(x-78,455-Math.abs(sin(t*9))*42,[x-140,325+sin(t*18)*30],-1,OR,SK,34,26);arm(x+78,455-Math.abs(sin(t*9))*42,[x+140,325-sin(t*18)*30],1,OR,SK,34,26);
  for(let m=0;m<3;m++){const p=(t*2.2+m/3)%1;g.globalAlpha=.6*(1-p);S('#fff',el(x+150+p*90,480-p*30+m*8,16+p*16,12+p*12),0)}g.globalAlpha=1}
 g.drawImage(BUS,-200,-130);
 for(const x of[640,880,1240,1480]){const a=sin(t*3+x)*.05*(1+cl(mv/20)*2);at(x,112,1,a,()=>{ink(12,c=>{c.moveTo(0,0);c.lineTo(0,46)});ink(6,c=>{c.moveTo(0,0);c.lineTo(0,46)},'#d9d9e2');ink(15,c=>c.arc(0,72,25,0,2*PI));ink(8,c=>c.arc(0,72,25,0,2*PI),'#fff')})}
 S('#4a5a86',rr(300,400,260,420,46));S('#5d70a6',rr(322,424,216,360,34),0);                    // driver's seat
 S('#c94f5d',rr(860,395,285,420,50));S('#e0707b',rr(884,420,237,360,36),0);S('#fff',rr(925,395,155,60,14),4);     // passenger seat
 S('#c94f5d',rr(1265,430,285,420,50));S('#e0707b',rr(1289,455,237,360,36),0);
 if(n>0){g.fillStyle=`rgba(24,22,70,${.3*n})`;g.fillRect(-300,-300,2400,1500)}
 if(i===13){g.fillStyle='rgba(30,40,110,.74)';g.fillRect(-300,-300,2400,1500);for(let m=0;m<30;m++){const a=m/30*2*PI+Math.floor(t*12)*.7;S('rgba(255,255,255,.5)',c=>{c.moveTo(985+290*cos(a),455+230*sin(a));c.lineTo(985+900*cos(a-.02),455+900*sin(a-.02));c.lineTo(985+900*cos(a+.02),455+900*sin(a+.02));c.closePath()},0)}}
 if(i===15){const e=ez(q/.5);g.fillStyle=`rgba(14,14,50,${.62*e})`;g.fillRect(-300,-300,2400,1500);S(`rgba(255,244,190,${.3*e})`,c=>{c.moveTo(930,-200);c.lineTo(1070,-200);c.lineTo(1260,900);c.lineTo(740,900);c.closePath()},0)}
 if(i<10){at(225,632,1,-.12+sin(t*4)*.05*cl(mv/20),()=>{ink(28,c=>c.ellipse(0,0,46,104,0,0,2*PI));ink(17,c=>c.ellipse(0,0,46,104,0,0,2*PI),'#4d5566');ink(9,c=>{c.moveTo(-40,0);c.lineTo(40,0)},'#4d5566')})}
 if(i!==13)boss(Vx,Vy,t,s);if(i>1)jun(Jx,Jy,1,t,s);
 // rail, fare machine
 S('#5fa090',rr(-220,722,2040,420,0));ink(26,c=>{c.moveTo(-220,712);c.lineTo(1820,712)});ink(16,c=>{c.moveTo(-220,712);c.lineTo(1820,712)},'#ffc93c');
 if(i<10){S('#6b7486',rr(660,640,60,120,6));S('#3b4660',rr(622,540,136,122,18));const ok=i===6&&q>.0;S(ok?'#7df0a0':'#c9f0ff',rr(638,556,104,54,8),4);g.fillStyle=OL;g.textAlign='center';g.font='30px Jua';g.fillText(ok?'감사!':i>4&&i<7?'1,500원':'카드',690,594);S(ok?'#7df0a0':'#ff8a6b',el(690,636,12,12),4)}
 if(i>1){const y=Jy+42;if(i===6)at(Jx+jh[0][0]-26,Jy+jh[0][1]-10,1,-.3,()=>{S('#4f8df0',rr(-40,-26,72,48,7),4);S('#ffe27a',rr(-30,-12,18,14,3),0)});
  arm(Jx-98,y,[Jx+jh[0][0],Jy+jh[0][1]],-1,OR,SK,44,i===15?60:30);arm(Jx+98,y,[Jx+jh[1][0],Jy+jh[1][1]],1,OR,SK,44,i===15?60:30)}
 if(i!==13){const y=Vy+44,W='#f7f9ff',sk='#f7cba4';arm(Vx-98,y,[Vx+vh[0][0],Vy+vh[0][1]],-1,W,sk,42,24);arm(Vx+98,y,[Vx+vh[1][0],Vy+vh[1][1]],1,W,sk,42,24);
  if(i===3)at(Vx+vh[1][0],Vy+vh[1][1],1,.1,()=>{ink(24,c=>{c.moveTo(-6,-14);c.lineTo(-6,-44)});ink(15,c=>{c.moveTo(-6,-12);c.lineTo(-6,-44)},sk)})}
 if(s.je==='sleep'&&i>1){g.font='70px Jua';g.textAlign='center';for(let m=0;m<3;m++){const p=(t*.45+m/3)%1;g.globalAlpha=sin(p*PI);at(Jx+130+p*90+sin(p*7)*12,Jy-200-p*170,.5+p*.7,.2,()=>{g.lineWidth=12;g.strokeStyle=OL;g.strokeText('Z',0,0);g.fillStyle='#fff';g.fillText('Z',0,0)})}g.globalAlpha=1}
 if(i===10&&s.je==='wide'||i===11&&q<.4)for(let m=-1;m<2;m++)at(Jx+m*75,Jy-345,1,m*.45,()=>S('#ffe27a',c=>{c.moveTo(-9,0);c.lineTo(-13,-44);c.lineTo(13,-44);c.lineTo(9,0);c.closePath()}));
 if(i===6&&q>0)for(let m=0;m<5;m++)star4(690+90*cos(m*1.26+t),590+80*sin(m*1.26+t),9+6*sin(t*7+m*2));
 g.restore();
}

// ---------- page ----------
const font=(px,f='Baloo',w=700)=>`${w} ${px}px ${f==='Jua'?'Jua':'Baloo,Jua'}`;
function tx(s,x,y,px,col,f='Baloo',w=700,al='center'){G.font=font(px,f,w);G.fillStyle=col;G.textAlign=al;G.fillText(s,x,y)}
function wrap(s,x,y,px,col,max,lh,w=700){G.font=font(px,'Baloo',w);const o=[];let c='';for(const a of s.split(' ')){const n=c?c+' '+a:a;if(G.measureText(n).width>max&&c){o.push(c);c=a}else c=n}o.push(c);o.forEach((q,i)=>tx(q,x,y+i*lh,px,col,'Baloo',w));return o.length}
function logo(x,y,s){G.save();G.translate(x,y);G.scale(s,s);                              // speech bubble with the first Korean letter
 S('#ff7d5c',c=>{c.roundRect(-42,-40,84,72,24)},0,G);S('#ff7d5c',c=>{c.moveTo(-22,22);c.lineTo(-30,50);c.lineTo(8,28);c.closePath()},0,G);G.font='56px Jua';G.fillStyle='#fff';G.textAlign='center';G.fillText('한',0,15);G.restore()}
function words(l,t){
 const pad=22,gap=14;let k=1.3,rows,ws;
 const meas=()=>{ws=l.words.map(w=>{let m=0;[[w[0],44],[w[1],80],[w[2],36]].forEach(([s,p],j)=>{G.font=font(p*k,j===1?'Jua':'Baloo');m=Math.max(m,G.measureText(s).width)});return m+pad*2*k});rows=[[]];let x=0;ws.forEach((w,j)=>{if(x+w>900&&rows.at(-1).length){rows.push([]);x=0}rows.at(-1).push(j);x+=w+gap})};
 meas();while(k>.8&&rows.length>1){k-=.1;meas()}
 const rh=222*k,h=rows.length*rh+20*(rows.length-1),y0=1235-h/2;let cur=-1;l.on.forEach((o,j)=>{if(t>=o-.04)cur=j});if(t>l.e+.5)cur=-1;
 rows.forEach((r,a)=>{let x=540-(r.reduce((q,j)=>q+ws[j]+gap,-gap))/2;const y=y0+a*(rh+20);for(const j of r){const w=l.words[j],c=x+ws[j]/2;
  if(j===cur){const e=back((t-l.on[j]+.04)/.18);G.save();G.translate(c,y+rh/2);G.scale(.9+.1*e,.9+.1*e);G.beginPath();G.roundRect(-ws[j]/2,-rh/2,ws[j],rh,16);G.fillStyle='rgba(255,184,77,.2)';G.fill();G.lineWidth=4;G.strokeStyle=UI.box;G.stroke();G.restore()}
  tx(w[0],c,y+58*k,44*k,UI.pron);tx(w[1],c,y+142*k,80*k,UI.ko,'Jua',400);tx(w[2],c,y+198*k,36*k,UI.gloss,'Baloo',600);x+=ws[j]+gap}});
 wrap(l.bn,540,y0+h+112,68,'#fff',880,80,800);
}
const panel=(x,y,w,h)=>{G.fillStyle=UI.panel;G.beginPath();G.roundRect(x,y,w,h,32);G.fill()};
function draw(t){
 G.setTransform(1,0,0,1,0,0);G.fillStyle=UI.bg;G.fillRect(0,0,1080,1920);
 const T1=D.story,T2=T1+D.card.seconds;
 if(t<T2){logo(180,150,.8);tx(D.brand,232,166,48,UI.ink,'Baloo',700,'left');tx(D.footer,540,1812,36,UI.ink,'Baloo',600)}
 if(t<T1){tx(D.title,540,288,68,UI.ink,'Baloo',800);scene(t);
  G.save();G.beginPath();G.roundRect(68,350,944,531,26);G.clip();G.drawImage(pic,68,350,944,531);G.restore();G.lineWidth=7;G.strokeStyle=UI.panel;G.beginPath();G.roundRect(68,350,944,531,26);G.stroke();
  panel(68,925,944,745);const i=li(t),l=D.lines[i];words(l,t)}
 else if(t<T2){const c=D.card,u=t-T1,e=ez(u/.35);G.globalAlpha=e;G.translate(0,(1-e)*40);
  tx(c.q,540,400,88,UI.key,'Baloo',800);tx(c.a,540,535,68,UI.ink,'Baloo',800);wrap(c.note,540,630,46,UI.ink,860,60,600);
  panel(100,850,880,540);tx(c.tag,540,940,42,UI.pron);const p=u>1.6&&u<3?1+.05*sin((u-1.6)/1.4*PI):1;G.save();G.translate(540,1075);G.scale(p,p);tx(c.ko,0,0,112,'#fff','Jua',400);G.restore();tx(c.pron,540,1165,54,UI.pron);tx(c.bn,540,1300,76,'#fff','Baloo',800);
  tx(c.sum,540,1500,46,UI.ink);G.globalAlpha=1}
 else{const u=t-T2,o=D.outro;logo(540,660,3.2*back(u/.45));G.globalAlpha=ez((u-.25)/.3);tx(D.brand,540,960,110,UI.ink,'Baloo',800);tx(o.line,540,1050,54,UI.ink,'Baloo',600);
  const p=1+.02*sin(u*6);G.save();G.translate(540,1260);G.scale(p,p);G.fillStyle=UI.panel;G.beginPath();G.roundRect(-440,-66,880,132,66);G.fill();tx(o.cta,0,17,50,'#fff');G.restore();G.globalAlpha=1}
}
window.grab=t=>{draw(t);return cv.toDataURL('image/jpeg',.94)};
Promise.all([document.fonts.load('700 40px Baloo','কখগ'),document.fonts.load('40px Jua','한글')]).then(()=>{background();window.ready=true;
 if(!navigator.webdriver){const s=performance.now();(function f(){draw((performance.now()-s)/1000%D.total);requestAnimationFrame(f)})()}});
