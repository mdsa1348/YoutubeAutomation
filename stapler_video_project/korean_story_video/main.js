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

// ---------- the story: camera, faces and hands for every line ----------
const M={x:480,y:590},V={x:1110,y:560};           // neck positions
const CAM={wide:[800,455,1],two:[800,450,1.14],mina:[520,452,1.72],boss:[1105,430,1.6],xmina:[482,435,2.35]};
const rest={ml:[375,655],mr:[590,655],vl:[1005,650],vr:[1225,650]};
const L=[
 {cam:'wide',me:'happy',ve:'open',mr:[640,400]},
 {cam:'boss',ve:'happy',vl:[925,455],vr:[1300,455]},
 {cam:'mina',me:'open',mr:[690,560]},
 {cam:'boss',ve:'worry',vr:[1275,390]},
 {cam:'mina',me:'smug',mr:[545,640],ml:[415,640]},
 {cam:'two',me:'star',ve:'happy',vl:[960,630]},
 {cam:'mina',me:'happy',ml:[415,650],mr:[640,470]},
 {cam:'mina',me:'wide',ml:[355,560],mr:[610,560]},
 {cam:'wide',me:'cry',ve:'wide',ml:[330,400],mr:[640,400]},
 {cam:'boss',ve:'worry',vl:[985,545],vr:[1255,560]},
 {cam:'xmina',me:'wide',ml:[375,655],mr:[590,655]},
 {cam:'boss',ve:'happy',vl:[950,480]},
 {cam:'mina',me:'happy',ml:[420,640],mr:[575,640]},
 {cam:'two',ve:'open',me:'happy',vl:[960,640]},
 {cam:'mina',me:'star',ml:[395,350],mr:[570,350]},
 {cam:'wide',me:'happy',ve:'wide',ml:[395,350],mr:[570,350],vl:[975,400],vr:[1250,400]}];
const li=t=>{let i=0;while(i<D.lines.length-1&&t>=D.lines[i+1].t0)i++;return i};

// ---------- faces ----------
function eye(x,y,k,t,seed,side){
 const bl=(t*.31+seed)%1<.035;
 if(k==='happy'||k==='smug'){ink(7,c=>c.arc(x,y+(k==='smug'?-8:10),19,k==='smug'?.15*PI:1.15*PI,k==='smug'?.85*PI:1.85*PI));return}
 if(bl&&k!=='wide'&&k!=='cry'){ink(7,c=>{c.moveTo(x-17,y);c.lineTo(x+17,y)});return}
 if(k==='wide'){S('#fff',el(x,y,28,32),5);S(OL,el(x+3*sin(t*50),y,8,9),0);return}
 S('#3a1f1c',el(x,y,18,25),0);S('#7a4632',el(x,y+10,12,11),0);S('#fff',el(x-6,y-9,7,8),0);S('#fff',el(x+7,y+9,3.5,4),0);
 if(k==='star'){at(x,y-4,1,t*2,()=>S('#fff',c=>{for(let i=0;i<8;i++){const r=i%2?4:15;c.lineTo(r*cos(i*PI/4),r*sin(i*PI/4))}c.closePath()},0))}
 if(k==='cry'){ink(6,c=>{c.moveTo(x-20,y-24+side*7);c.lineTo(x+20,y-24-side*7)});
  S('#8fd6ff',c=>{c.moveTo(x-9,y+20);c.bezierCurveTo(x-16,y+60,x-14+side*14,y+80,x+side*20-8,y+95);c.lineTo(x+side*20+9,y+92);c.bezierCurveTo(x+10,y+70,x+10,y+40,x+9,y+20);c.closePath()},3)}
}
function mouth(x,y,a,k,w=1){
 if(a>.12||k==='wide'||k==='cry'){const h=(k==='wide'||k==='cry'?22:7)+a*30,ww=(25+a*8)*w;
  g.save();S('#7c1f2b',el(x,y+h*.35,ww,h),5);g.beginPath();el(x,y+h*.35,ww-2,h-2)(g);g.clip();S('#ff8f8f',el(x,y+h*1.15,ww*.8,h*.6),0);S('#fff',rr(x-ww*.7,y-h*.8,ww*1.4,h*.35,4),0);g.restore()}
 else if(k==='worry')ink(6,c=>c.arc(x,y+16,17*w,1.2*PI,1.8*PI));
 else ink(6,c=>c.arc(x,y-12,24*w,.18*PI,.82*PI));
}
const skinMix=r=>`rgb(${mix(255,240,r)|0},${mix(216,92,r)|0},${mix(184,70,r)|0})`;

function mina(t,st){                                  // girl: side buns, yellow hoodie
 const b=sin(t*2.4)*3,sk=skinMix(st.red),HR='#4a2a2a';
 at(M.x,M.y+b,1,0,()=>{
  S('#ffc93c',c=>{c.moveTo(-60,-22);c.bezierCurveTo(-130,-5,-142,120,-150,320);c.lineTo(150,320);c.bezierCurveTo(142,120,130,-5,60,-22);c.closePath()});
  S('#f0a81e',c=>{c.moveTo(-72,-14);c.bezierCurveTo(-60,42,60,42,72,-14);c.bezierCurveTo(40,-40,-40,-40,-72,-14)});
  ink(5,c=>{c.moveTo(-22,24);c.lineTo(-25,66)},'#fff');ink(5,c=>{c.moveTo(22,24);c.lineTo(25,62)},'#fff');
 });
 at(M.x+st.shake,M.y-14+b,1,st.tilt,()=>{
  for(const s of[-1,1]){S(HR,el(s*128,-232+sin(t*2.4-.6)*3,48,46));ink(4,c=>c.arc(s*128,-232,24,.3,4),'#6b4038');S('#ff6f91',el(s*102,-206,17,13,s*.8))}
  S(HR,el(0,-140,146,134));
  S(sk,el(-128,-108,20,24));S(sk,el(128,-108,20,24));
  S(sk,c=>{c.moveTo(-124,-150);c.bezierCurveTo(-138,-50,-90,2,0,4);c.bezierCurveTo(90,2,138,-50,124,-150);c.bezierCurveTo(100,-250,-100,-250,-124,-150)});
  S(HR,c=>{c.moveTo(-134,-126);c.bezierCurveTo(-140,-262,-50,-280,0,-278);c.bezierCurveTo(60,-280,142,-258,134,-126);c.bezierCurveTo(116,-150,104,-170,98,-192);c.quadraticCurveTo(66,-160,34,-160);c.quadraticCurveTo(44,-176,42,-194);c.quadraticCurveTo(0,-154,-52,-160);c.quadraticCurveTo(-40,-174,-42,-192);c.quadraticCurveTo(-84,-160,-134,-126);c.closePath()});
  ink(9,c=>c.arc(0,-150,108,1.2*PI,1.42*PI),'#7a4a40');
  const f=10;g.globalAlpha=.55*(1-st.red);for(const s of[-1,1])S('#ff9a8f',el(f+s*82,-58,22,13),0);g.globalAlpha=1;
  const br=st.me==='wide'||st.me==='cry'?-10:0;for(const s of[-1,1])ink(7,c=>{c.moveTo(f+s*30,-140+br+(st.me==='smug'?6:0));c.quadraticCurveTo(f+s*50,-150+br,f+s*70,-140+br)});
  eye(f-50,-96,st.me,t,.1,-1);eye(f+50,-96,st.me,t,.1,1);
  ink(4,c=>c.arc(f+4,-66,6,.2*PI,.9*PI));
  if(st.chew){const k=sin(t*26);S('#ffb79c',el(f+34*Math.sign(k||1),-40,24,18),4);ink(6,c=>{c.moveTo(f-12,-36);c.lineTo(f+12,-36+k*4)})}
  else mouth(f,-40,st.amp,st.me);
  if(st.milk)ink(11,c=>{c.moveTo(f-26,-55);c.quadraticCurveTo(f-13,-64,f,-55);c.quadraticCurveTo(f+13,-64,f+26,-55)},'#fff');
  if(st.red>.5)for(let i=0;i<4;i++){const s=i%2?1:-1,q=(t*1.6+i*.27)%1;S('#aee3ff',el(s*(70+i*18+q*36),-190+q*130,7,11,s*-.5),3)}
 });
}
function boss(t,st){                                  // stall owner: headband, moustache, apron
 const b=sin(t*2+1)*3,sk='#f3c39a',HR='#6d6670';
 at(V.x,V.y+b,1,0,()=>{
  S('#4b8fb8',c=>{c.moveTo(-70,-20);c.bezierCurveTo(-175,0,-195,120,-200,330);c.lineTo(200,330);c.bezierCurveTo(195,120,175,0,70,-20);c.closePath()});
  S(sk,c=>{c.moveTo(-42,-26);c.lineTo(0,34);c.lineTo(42,-26);c.closePath()});
  S('#e4573d',c=>{c.moveTo(-88,70);c.lineTo(88,70);c.lineTo(112,330);c.lineTo(-112,330);c.closePath()});
  ink(12,c=>{c.moveTo(-84,72);c.lineTo(-74,-14);c.moveTo(84,72);c.lineTo(74,-14)});ink(5,c=>{c.moveTo(-84,72);c.lineTo(-74,-14);c.moveTo(84,72);c.lineTo(74,-14)},'#e4573d');
 });
 at(V.x+st.vshake,V.y-12+b,1,st.vtilt,()=>{
  const f=-14;
  S(HR,el(0,-150,132,120));
  S(sk,el(-130,-100,21,28));S(sk,el(130,-100,21,28));
  S(sk,c=>{c.moveTo(-124,-170);c.bezierCurveTo(-130,-90,-128,-30,-84,-2);c.bezierCurveTo(-45,16,45,16,84,-2);c.bezierCurveTo(128,-30,130,-90,124,-170);c.closePath()});
  S(HR,c=>{c.moveTo(-126,-190);c.bezierCurveTo(-110,-290,-50,-268,-30,-290);c.bezierCurveTo(-5,-268,20,-296,44,-276);c.bezierCurveTo(100,-282,122,-240,126,-190);c.closePath()});
  S('#3f9b6c',el(150,-196,34,13,.5));S('#3f9b6c',el(146,-172,32,12,1));
  S('#3f9b6c',c=>{c.moveTo(-134,-206);c.quadraticCurveTo(0,-236,134,-206);c.lineTo(134,-166);c.quadraticCurveTo(0,-194,-134,-166);c.closePath()});
  g.globalAlpha=.4;for(const s of[-1,1])S('#ff8d78',el(f+s*82,-62,22,13),0);g.globalAlpha=1;
  const up=st.ve==='wide'?-14:0,wr=st.ve==='worry'?12:0;
  for(const s of[-1,1])ink(13,c=>{c.moveTo(f+s*28,-142+up-wr);c.quadraticCurveTo(f+s*52,-154+up,f+s*76,-138+up+wr*.6)},HR);
  eye(f-48,-102,st.ve==='worry'?'open':st.ve,t,.6,-1);eye(f+48,-102,st.ve==='worry'?'open':st.ve,t,.6,1);
  mouth(f,-26,st.vamp,st.ve,.9);
  S('#eab083',el(f,-72,19,15),4);
  S(HR,c=>{c.moveTo(f,-57);c.bezierCurveTo(f-20,-66,f-52,-56,f-62,-34);c.bezierCurveTo(f-40,-36,f-16,-36,f,-42);c.bezierCurveTo(f+16,-36,f+40,-36,f+62,-34);c.bezierCurveTo(f+52,-56,f+20,-66,f,-57)},4);
 });
}
function arm(sx,sy,h,side,col,skin,w=44,bend=46){
 const mx=(sx+h[0])/2+side*bend,my=(sy+h[1])/2+30,p=c=>{c.moveTo(sx,sy);c.quadraticCurveTo(mx,my,h[0],h[1])};
 ink(w+10,p);ink(w,p,col);
 S(skin,el(h[0],h[1],w*.56,w*.56));ink(4,c=>c.arc(h[0]+side*3,h[1],w*.28,-.6,1.2));
}

// ---------- props ----------
const rice=(x,y,r,s=1)=>at(x,y,s,r,()=>{S('#ef4a2b',rr(-26,-10,52,20,10),4);ink(4,c=>{c.moveTo(-14,-4);c.lineTo(8,-4)},'#ff9b7a')});
function bowl(x,y,n,s=1){at(x,y,s,0,()=>{S('#c93618',el(0,-6,74,20));for(let i=0;i<n;i++)rice(-42+(i%4)*28,-14-(i>3?13:0)+R(i)*5,R(i+9)*.9-.45,.8);
 S('#7ed0a6',c=>{c.moveTo(-76,-6);c.bezierCurveTo(-70,56,-35,58,0,58);c.bezierCurveTo(35,58,70,56,76,-6);c.bezierCurveTo(50,16,-50,16,-76,-6)});ink(6,c=>{c.moveTo(-56,22);c.quadraticCurveTo(0,40,56,22)},'#fff')})}
const jug=(x,y,r)=>at(x,y,1,r,()=>{ink(16,c=>c.arc(50,0,30,-1.3,1.3));ink(7,c=>c.arc(50,0,30,-1.3,1.3),'#bfe6f5');S('rgba(200,238,250,.88)',c=>{c.moveTo(-42,-62);c.lineTo(48,-62);c.lineTo(40,62);c.lineTo(-36,62);c.closePath()});ink(6,c=>{c.moveTo(-20,-40);c.lineTo(-17,30)},'#fff')});
const milk=(x,y,r,s=1)=>at(x,y,s,r,()=>{S('#fff',rr(-38,-40,76,100,4));S('#e8f3ff',c=>{c.moveTo(-38,-40);c.lineTo(-22,-74);c.lineTo(22,-74);c.lineTo(38,-40);c.closePath()});S('#fff',rr(-24,-90,48,18,3));S('#4f8df0',rr(-36,4,72,34,0),0);g.fillStyle='#fff';g.font='28px Jua';g.textAlign='center';g.fillText('우유',0,31)});
const skewer=(x,y,r)=>at(x,y,1,r,()=>{ink(9,c=>{c.moveTo(0,50);c.lineTo(0,-90)});ink(4,c=>{c.moveTo(0,50);c.lineTo(0,-90)},'#e9c58d');rice(0,-52,.1);rice(0,-78,-.1)});
const star4=(x,y,r,col='#fff3b0')=>S(col,c=>{for(let i=0;i<8;i++){const q=i%2?r*.3:r;c.lineTo(x+q*cos(i*PI/4),y+q*sin(i*PI/4))}c.closePath()},0);

let BG;function background(){
 const o=g;BG=document.createElement('canvas');BG.width=2000;BG.height=1160;g=BG.getContext('2d');g.translate(200,130);
 let q=g.createLinearGradient(0,-100,0,700);q.addColorStop(0,'#2b2a63');q.addColorStop(.6,'#7a4a8c');q.addColorStop(1,'#f08a6c');g.fillStyle=q;g.fillRect(-200,-130,2000,1160);
 for(let i=0;i<40;i++)star4(-150+R(i)*1900,R(i+50)*200,3+R(i+9)*5);
 for(let i=0;i<13;i++){const x=-200+i*150,h=200+R(i+3)*190;S('#3d2f66',rr(x,640-h,140,h+100,4),0);for(let a=0;a<3;a++)for(let b=0;b<6;b++)if(R(i*31+a*7+b)>.45)S('#ffd98a',rr(x+18+a*40,660-h+b*44,22,24,3),0)}
 S('#5b2b3a',rr(-200,600,2000,500,0),0);
 for(const x of[40,1520])S('#b98252',rr(x,60,34,900,6));                       // stall posts
 S('#8a5636',rr(610,262,370,250,12));S('#fff4dc',rr(626,278,338,218,6),4);      // menu board
 g.fillStyle='#d8412f';g.font='50px Jua';g.textAlign='center';g.fillText('떡볶이',795,347);g.fillStyle='#4a2f2a';g.font='38px Jua';g.fillText('어묵 · 튀김',795,409);g.fillStyle='#d8412f';g.fillText('아주 매워요!',795,467);
 for(let i=0;i<14;i++){const x=-120+i*132;S(i%2?'#fff1dd':'#f2603f',c=>{c.moveTo(x,-130);c.lineTo(x+132,-130);c.lineTo(x+132,95);c.arc(x+66,95,66,0,PI);c.closePath()})}
 ink(5,c=>{c.moveTo(56,190);c.quadraticCurveTo(800,265,1536,190)});g=o}
function counter(t){
 S('#d99a5b',rr(-220,668,2040,40,8));S('#b9743d',rr(-220,706,2040,400,0));for(let i=0;i<14;i++)ink(4,c=>{c.moveTo(-160+i*150,712);c.lineTo(-160+i*150,1000)},'#8f5429');
 S('#5b6070',c=>{c.moveTo(690,628);c.lineTo(930,628);c.lineTo(905,690);c.lineTo(715,690);c.closePath()});S('#c93618',el(810,628,120,25));for(let i=0;i<11;i++)rice(728+i*16.5,622+R(i+4)*13+sin(t*3+i)*1.5,R(i)*1.6-.8,.75);
 for(let i=0;i<5;i++){const q=(t*.35+i*.2)%1;g.globalAlpha=.32*sin(q*PI);S('#fff',el(750+i*30+sin(q*5+i)*14,600-q*190,16+q*24,20+q*20),0)}g.globalAlpha=1}

function state(t){const i=li(t),l=D.lines[i],A=L[i],P=L[Math.max(0,i-1)],k=i?ez((t-l.t0)/.28):1,s={i,l,u:t-l.t0,q:t-l.s};
 for(const h of['ml','mr','vl','vr']){const a=P[h]||rest[h],b=A[h]||rest[h];s[h]=[mix(a[0],b[0],k),mix(a[1],b[1],k)]}
 const am=t<D.story?D.amp[Math.floor(t*30+.5)]||0:0;s.amp=l.who==='mina'?am:0;s.vamp=l.who==='boss'?am:0;s.me=A.me||'open';s.ve=A.ve||'open';
 s.tilt=sin(t*1.7)*.02+s.amp*.03;s.vtilt=sin(t*1.5+2)*.02-s.vamp*.03;s.shake=s.vshake=0;
 s.red=i===7?ez((s.q+.6)/.9):i>7&&i<12?1:i===12?1-ez((s.u-.5)/1.3):0;s.milk=i===12&&s.q>-.2||i===13;return s}

function scene(t){
 const s=state(t),{i,u,q}=s,cam=CAM[s.i===7&&q>.1?'xmina':L[i].cam],full=s.l.t1-s.l.t0;
 if(i===0)s.mr[0]+=sin(t*13)*26;
 if(i===7){if(u<1.7){s.chew=u>.45;s.me=u<.45?'happy':'open';const e=ez(u/.35)*(1-ez((u-.5)/.4));s.mr=[mix(610,560,e),mix(620,545,e)]}else if(q<0)s.me='wide'}
 if(i===8){s.ml[1]+=sin(t*24)*42;s.mr[1]-=sin(t*24)*42;s.shake=sin(t*37)*7}
 if(i===7&&q>0||i===10)s.shake=sin(t*70)*4;
 if(i===12&&u<1.75){const e=ez(u/.3);s.mr=[mix(590,530,e),mix(655,555+sin(t*16)*5,e)];s.ml=[mix(375,455,e),mix(655,570,e)];s.tilt=-.1*e;s.me='happy'}
 if(i===15)s.vshake=sin(t*40)*4*(1-ez(q/1.2));
 const z=cam[2]*(1+.05*u/full),W=1408,H=792,sh=(i===7&&q>.9||i===10&&q>0)?6*(1-cl((q-.9)/1.4)):0;
 g.setTransform(1,0,0,1,0,0);g.save();g.translate(W/2+sin(t*80)*sh,H/2+cos(t*73)*sh);g.scale(z*.88,z*.88);g.translate(-cam[0],-cam[1]);
 g.drawImage(BG,-200,-130);
 for(let k=0;k<12;k++){const p=(k+.5)/12,x=56+p*1480,y=190+4*37*p*(1-p);S(k%3?'#ffe9a3':'#ffb35c',el(x,y+18,13,17),4);g.globalAlpha=.16+.06*sin(t*3+k*2);S('#ffe9a3',el(x,y+18,36,36),0);g.globalAlpha=1}
 if(i===10){g.fillStyle='rgba(30,40,110,.72)';g.fillRect(-300,-300,2400,1500);for(let k=0;k<30;k++){const a=k/30*2*PI+Math.floor(t*12)*.7;S('rgba(255,255,255,.5)',c=>{c.moveTo(482+300*cos(a),430+240*sin(a));c.lineTo(482+900*cos(a-.02),430+900*sin(a-.02));c.lineTo(482+900*cos(a+.02),430+900*sin(a+.02));c.closePath()},0)}}
 if(i===7&&q>0){g.fillStyle='rgba(255,90,30,.6)';g.fillRect(-300,-300,2400,1500);for(let k=0;k<26;k++){const a=k/26*2*PI+t*.5;S('rgba(255,214,80,.6)',c=>{c.moveTo(482,430);c.lineTo(482+1100*cos(a-.055),430+1100*sin(a-.055));c.lineTo(482+1100*cos(a+.055),430+1100*sin(a+.055));c.closePath()},0)}}
 boss(t,s);mina(t,s);
 if(i===7&&q>.75){const e=ez((q-.75)/.25)*(1-ez((q-2.3)/.5)),fl=.9+.1*sin(t*45);         // fire breath
  for(const[c1,w,l]of[['#ff5a1f',78,430],['#ffa62b',52,330],['#fff0a0',26,210]])S(c1,c=>{c.moveTo(505,540);c.bezierCurveTo(560+l*.3*e,540-w*e,480+l*.8*e,520-w*1.5*e*fl,505+l*e*fl,520+sin(t*31)*20);c.bezierCurveTo(480+l*.8*e,560+w*1.4*e,560+l*.3*e,560+w*.7*e,505,556);c.closePath()},c1==='#ff5a1f'?5:0)}
 if(s.red>.6)for(let k=0;k<6;k++){const p=(t*1.3+k/6)%1,d=k%2?1:-1;g.globalAlpha=.75*(1-p);S('#fff',el(480+d*(158+p*80),475-p*90,13+p*24,11+p*20),0)}g.globalAlpha=1;
 counter(t);
 // bowl and carton on the counter
 if(i===5){const e=ez((q-.05)/.7);bowl(mix(945,600,e),640,7)}
 if(i>5&&i<14&&!(i===9||i===11))bowl(i===6?480:485,648,i<7?7:i===7?5:3,.95);
 if(i===13)milk(690,618,0,.8);
 const Y='#ffc93c',B='#4b8fb8',ms=skinMix(0),vs='#f3c39a';
 if(i===6||i===7&&u<.75)skewer(s.mr[0],s.mr[1]-20,i===6?.15+sin(t*5)*.06:-.45);
 if(i===12&&u<1.75)milk(508,540,-.5,.85);else if(i===12)milk(640,625,0,.8);
 if(i===9)jug(1000,500,-2.3-ez(q/.5)*.45+sin(t*18)*.05);
 if(i===11)milk(945,420,sin(t*4)*.07,1.15);
 if(i>=14)bowl(482,330,0,1);
 const by=sin(t*2.4)*3,vy=sin(t*2+1)*3;
 arm(385,628+by,s.ml,-1,Y,ms,42,30);arm(576,628+by,s.mr,1,Y,ms,42,30);arm(975,622+vy,s.vl,-1,B,vs,52,40);arm(1245,622+vy,s.vr,1,B,vs,52,40);
 if(i===3)ink(26,c=>{c.moveTo(s.vr[0],s.vr[1]-16);c.lineTo(s.vr[0],s.vr[1]-54)}),ink(16,c=>{c.moveTo(s.vr[0],s.vr[1]-12);c.lineTo(s.vr[0],s.vr[1]-54)},vs);
 if(i===9&&q>.75){const p=cl((q-.75)/.5);S('#8fd6ff',c=>{const y=mix(560,650,p*p);c.moveTo(948,y-20);c.quadraticCurveTo(966,y+6,948,y+10);c.quadraticCurveTo(930,y+6,948,y-20)},4)}
 if(i===11)for(let k=0;k<6;k++)star4(945+110*cos(k+t*.8),410+100*sin(k+t*.8),10+7*sin(t*6+k*2));
 if(i===14)for(let k=0;k<5;k++)star4(482+(k-2)*75,265-R(k)*30,10+8*sin(t*7+k*2));
 if(i===15&&q>.1){const e=back((q-.1)/.25);for(let k=-1;k<2;k++)at(1110+k*70,225,e,k*.45,()=>S('#ffe27a',c=>{c.moveTo(-9,0);c.lineTo(-13,-46);c.lineTo(13,-46);c.lineTo(9,0);c.closePath()}))}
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
