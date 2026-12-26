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

const star4=(x,y,r,col='#fff3b0')=>S(col,c=>{for(let i=0;i<8;i++){const q=i%2?r*.3:r;c.lineTo(x+q*cos(i*PI/4),y+q*sin(i*PI/4))}c.closePath()},0);

const layer=(w,h,fn)=>{const o=g,c=document.createElement('canvas');c.width=w;c.height=h;g=c.getContext('2d');fn();g=o;return c};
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

const T0=i=>D.lines[i].t0,li=t=>{let i=0;while(i<D.lines.length-1&&t>=T0(i+1))i++;return i};
const txt=(s,x,y,px,col,f='Jua')=>{g.font=`${px}px ${f}`;g.textAlign='center';g.fillStyle=col;g.fillText(s,x,y)};
// ---------- people: every look is set by options in the episode's scene.js ----------
function face(o,p,q,t,id){
 const f=o.f,H=o.hair,sk=o.skin,Y=o.style;
 if(Y==='bun'){S(H,el(50,-285,62,54));S(H,el(0,-140,136,128))}
 if(Y==='perm')for(let k=0;k<13;k++){const a=PI*(.9+k*1.2/12);S(H,el(130*cos(a),-130+125*sin(a),44,44))}
 if(Y==='spiky')S(H,c=>{c.moveTo(-134,-100);for(let k=0;k<=8;k++){const a=PI*(1.02+k*.96/8);c.lineTo(128*cos(a),-140+122*sin(a));if(k<8){const b=a+PI*.06;c.lineTo(176*cos(b),-140+172*sin(b))}}c.lineTo(134,-100);c.closePath()});
 if(Y==='short'||Y==='side')S(H,el(0,-160,134,118));
 S(sk,el(-124,-100,19,24));S(sk,el(124,-100,19,24));
 S(sk,c=>{c.moveTo(-118,-165);c.bezierCurveTo(-132,-60,-84,4,0,6);c.bezierCurveTo(84,4,132,-60,118,-165);c.bezierCurveTo(95,-245,-95,-245,-118,-165)});
 if(Y==='long')S(H,c=>{c.moveTo(-132,-110);c.bezierCurveTo(-150,-300,150,-300,132,-110);c.quadraticCurveTo(118,-150,96,-172);c.lineTo(-88,-158);c.quadraticCurveTo(-116,-146,-132,-110);c.closePath()});
 if(Y==='bun')S(H,c=>{c.moveTo(-130,-120);c.bezierCurveTo(-140,-290,140,-290,130,-120);c.quadraticCurveTo(100,-190,20,-212);c.quadraticCurveTo(-90,-190,-130,-120);c.closePath()});
 if(Y==='short')S(H,c=>{c.moveTo(-130,-130);c.bezierCurveTo(-150,-300,150,-300,130,-130);c.lineTo(108,-176);c.quadraticCurveTo(60,-160,40,-186);c.quadraticCurveTo(0,-158,-40,-184);c.quadraticCurveTo(-70,-160,-108,-172);c.closePath()});
 if(Y==='side')S(H,c=>{c.moveTo(-130,-130);c.bezierCurveTo(-165,-320,140,-330,130,-130);c.lineTo(112,-180);c.quadraticCurveTo(20,-160,-52,-212);c.quadraticCurveTo(-80,-170,-114,-166);c.closePath()});
 if(Y==='spiky')S(H,c=>{c.moveTo(-126,-140);c.quadraticCurveTo(-120,-250,0,-256);c.quadraticCurveTo(120,-250,126,-140);c.lineTo(88,-196);c.lineTo(66,-154);c.lineTo(30,-200);c.lineTo(2,-150);c.lineTo(-34,-200);c.lineTo(-64,-154);c.lineTo(-90,-194);c.closePath()});
 if(Y==='perm'){for(let k=0;k<6;k++)S(H,el(-98+k*39,-206+6*(k%2),32,30));for(let k=0;k<6;k++)ink(4,c=>c.arc(-98+k*39,-206+6*(k%2),15,.4,4),o.curl||'#fff')}
 if(Y!=='none'&&Y!=='perm')ink(8,c=>c.arc(-14,-150,96,1.22*PI,1.42*PI),o.shine||'rgba(255,255,255,.28)');
 if(o.under)o.under(t,q);
 g.globalAlpha=.45;for(const d of[-1,1])S('#ff8a80',el(f+d*80,-56,22,13),0);g.globalAlpha=1;
 const e=q.e,up=e==='wide'||e==='cry'?-10:0,w=e==='worry'?9:e==='angry'?-13:0;
 if(o.wrinkle)for(const d of[-1,1])ink(3,c=>{c.moveTo(f+d*74,-88);c.lineTo(f+d*88,-94);c.moveTo(f+d*74,-80);c.lineTo(f+d*89,-79)},'#b98263');
 for(const d of[-1,1])ink(o.brow||7,c=>{c.moveTo(f+d*30,-139+up-w);c.quadraticCurveTo(f+d*50,-149+up,f+d*70,-137+up+w*.6)},o.browCol||H);
 const k=e==='worry'||e==='angry'?'open':e;eye(f-48,-96,k,t,o.seed||.1,-1);eye(f+48,-96,k,t,o.seed||.1,1);
 if(o.lash&&(k==='open'||k==='star'))for(const d of[-1,1])ink(5,c=>{c.moveTo(f+d*63,-112);c.lineTo(f+d*76,-120)});
 if(o.glasses){for(const d of[-1,1])ink(6,c=>c.ellipse(f+d*50,-95,40,38,0,0,2*PI),o.glasses);ink(6,c=>{c.moveTo(f-11,-98);c.quadraticCurveTo(f,-106,f+11,-98)},o.glasses)}
 ink(4,c=>c.arc(f+Math.sign(f)*4,-62,7,.15*PI,.85*PI));
 if(o.beard)S(o.beard,c=>{c.moveTo(-96,-46);c.quadraticCurveTo(-60,-30,f-32,-42);c.quadraticCurveTo(f,-56,f+32,-42);c.quadraticCurveTo(60,-30,96,-46);c.bezierCurveTo(80,4,40,8,0,8);c.bezierCurveTo(-40,8,-80,4,-96,-46)},0);
 mouth(f,-34,q.amp,e==='angry'?'worry':e);
 if(o.mous)ink(8,c=>{c.moveTo(f-30,-46);c.quadraticCurveTo(f-14,-56,f,-50);c.quadraticCurveTo(f+14,-56,f+30,-46)},H);
 if(e==='sleep'){const r=18+15*sin(t*2.6);S('rgba(170,225,255,.75)',el(f+16+r*.7,-52+r*.6,r,r),4)}
 if(o.hat)o.hat(t,q);
 if(q.sweat)for(let k=0;k<4;k++){const d=k%2?1:-1,p=(t*1.4+k*.27)%1;S('#aee3ff',el(d*(76+k*16+p*34),-190+p*130,7,11,d*-.5),3)}
}
function person(o,p,q,t,id){
 const b=sin(t*2+(o.seed||0)*9)*3;
 if(o.style==='long')at(p.x+q.dx,p.y-12+b+q.dy,1,q.tilt,()=>S(o.hair,c=>{c.moveTo(-134,-170);c.bezierCurveTo(-165,-40,-168,80,-150,130);c.lineTo(150,130);c.bezierCurveTo(168,80,165,-40,134,-170);c.closePath()}));
 at(p.x,p.y+b+q.dy,1,q.lean||0,()=>{
  if(o.back)o.back(t,q);
  S(o.top,c=>{c.moveTo(-58,-20);c.bezierCurveTo(-135,-6,-148,110,-155,340);c.lineTo(155,340);c.bezierCurveTo(148,110,135,-6,58,-20);c.closePath()});
  if(o.body)o.body(t,q);
 });
 at(p.x+q.dx,p.y-12+b+q.dy,1,q.tilt,()=>o.head?o.head(t,q,()=>face(o,p,q,t,id)):face(o,p,q,t,id));
}
// ---------- one frame of the cartoon ----------
const R0=[[-105,95],[105,95]];let bg;
function background(){bg=layer(2000,1160,()=>{g.translate(200,130);EP.bg()})}
function scene(t){
 const i=li(t),l=D.lines[i],A=EP.L[i],P=EP.L[Math.max(0,i-1)],u=t-l.t0,q=t-l.s,k=i?ez(u/.3):1,fx=(A.fx||'').split(' '),has=n=>fx.includes(n);
 const s={i,l,u,q,A,p:{},q2:{}},am=t<D.story?D.amp[Math.floor(t*30+.5)]||0:0;
 for(const id of['a','b']){const o=EP.cast[id],a=A[id]||{},b=P[id]||{},R=o.rest||R0,h=[0,1].map(j=>{const m=(b.h||R)[j],n=(a.h||R)[j];return[mix(m[0],n[0],k),mix(m[1],n[1],k)]});
  const x=a.to!==undefined?mix(a.x??o.x,a.to,ez((q-(a.at||0))/(a.dur||1))):mix(b.to??b.x??o.x,a.x??o.x,a.cut?1:k),y=mix(b.y??o.y,a.y??o.y,k),on=q>0;
  const w={x,y,h,hide:a.hide,e:a.e||'open',amp:l.who===id?am:0,dx:0,dy:0,tilt:sin(t*1.8+(o.seed||0)*9)*.022+(a.tilt||0)*k,lean:0,sweat:has('sweat'+id)};
  if(a.e0&&!(on&&q>=(a.e0t||0)))w.e=a.e0;
  if(has('shake'+id)&&on||w.e==='cry')w.dx=sin(t*60)*4;
  if(has('jump'+id)&&on)w.dy=-Math.abs(sin(q*9))*36*Math.exp(-q*1.1);
  if(has('run'+id))w.dy=-Math.abs(sin(t*13))*22;
  if(has('no'+id)&&on)w.tilt+=.13*sin(q*11)*Math.exp(-q*.7);
  if(has('nod'+id)&&on)w.dy+=Math.abs(sin(q*7))*14*Math.exp(-q);
  if(has('bow'+id)){const e=ez(u/.35)*(1-ez((q-1.1)/.4));w.tilt+=.24*e*Math.sign(o.f);w.dy+=26*e}
  if(has('wave'+id))w.h[id==='a'?1:0][0]+=sin(t*13)*24;
  if(has('flail'+id)){w.h[0][1]+=sin(t*24)*38;w.h[1][1]-=sin(t*24)*38}
  if(has('faint'+id)){const e=ez((t-l.e-.15)/.45);w.lean=.35*e;w.tilt+=.3*e;w.dy+=190*e;w.dx+=60*e}
  s[id]=w}
 if(EP.tick)EP.tick(t,s);
 const a=s.a,b=s.b,cn=A.cam||'w',Z={a:[a.x+(EP.cast.a.f>0?45:-45),a.y-138,1.6],b:[b.x+(EP.cast.b.f>0?45:-45),b.y-138,1.6],xa:[a.x,a.y-125,2.15],xb:[b.x,b.y-125,2.15],w:[800,455,1],t:[(a.x+b.x)/2,435,1.25]};
 const C=EP.cams&&EP.cams[cn]||Z[cn],full=l.t1-l.t0,z=C[2]*(1+.05*u/full),sh=has('shock')&&q>0?6*(1-cl(q)):0;
 g.setTransform(1,0,0,1,0,0);g.save();g.translate(704+sin(t*80)*sh,396+cos(t*73)*sh);g.scale(z*.88,z*.88);g.translate(-C[0],-C[1]);
 g.drawImage(bg,-200,-130);if(EP.back)EP.back(t,s);
 if(has('shock')&&q>0){g.fillStyle=A.tint||'rgba(30,40,110,.74)';g.fillRect(-300,-300,2400,1500);for(let m=0;m<30;m++){const r=m/30*2*PI+Math.floor(t*12)*.7;S('rgba(255,255,255,.5)',c=>{c.moveTo(C[0]+290*cos(r),C[1]+230*sin(r));c.lineTo(C[0]+900*cos(r-.02),C[1]+900*sin(r-.02));c.lineTo(C[0]+900*cos(r+.02),C[1]+900*sin(r+.02));c.closePath()},0)}}
 if(has('spot')){const e=ez(q/.5),X=s[l.who].x;g.fillStyle=`rgba(14,14,50,${.62*e})`;g.fillRect(-300,-300,2400,1500);S(`rgba(255,244,190,${.3*e})`,c=>{c.moveTo(X-70,-200);c.lineTo(X+70,-200);c.lineTo(X+260,900);c.lineTo(X-260,900);c.closePath()},0)}
 const order=EP.order||['b','a'];for(const id of order)if(!s[id].hide)person(EP.cast[id],s[id],s[id],t,id);
 if(EP.front)EP.front(t,s);
 for(const id of order){const w=s[id],o=EP.cast[id];if(w.hide||w.lean>.05)continue;const X=w.x,Y=w.y+w.dy;if(EP.held)EP.held(t,s,id,[X+w.h[0][0],Y+w.h[0][1]],[X+w.h[1][0],Y+w.h[1][1]]);
  arm(X-98,Y+42,[X+w.h[0][0],Y+w.h[0][1]],-1,o.sleeve||o.top,o.glove||o.skin,43,o.bend||28);arm(X+98,Y+42,[X+w.h[1][0],Y+w.h[1][1]],1,o.sleeve||o.top,o.glove||o.skin,43,o.bend||28)}
 if(EP.over)EP.over(t,s);
 for(const id of['a','b']){const w=s[id];if(w.hide)continue;
  if(w.e==='sleep')for(let m=0;m<3;m++){const p=(t*.45+m/3)%1;g.globalAlpha=sin(p*PI);at(w.x+130+p*90+sin(p*7)*12,w.y-200-p*170,.5+p*.7,.2,()=>{g.font='70px Jua';g.textAlign='center';g.lineWidth=12;g.strokeStyle=OL;g.strokeText('Z',0,0);g.fillStyle='#fff';g.fillText('Z',0,0)});g.globalAlpha=1}
  if(has('mark'+id)&&q>.05){const e=back((q-.05)/.25);for(let m=-1;m<2;m++)at(w.x+w.dx+m*78,w.y+w.dy-338,e,m*.45,()=>S('#ffe27a',c=>{c.moveTo(-9,0);c.lineTo(-13,-44);c.lineTo(13,-44);c.lineTo(9,0);c.closePath()}))}
  if(has('stars'+id)&&q>0)for(let m=0;m<6;m++)star4(w.x+200*cos(m*1.05+t*.7),w.y-130+185*sin(m*1.05+t*.7),11+8*sin(t*7+m*2));
  if(has('ask'+id)&&q>0){const e=back(q/.25);at(w.x+(EP.cast[id].f>0?-165:165),w.y-250,e,.12*sin(t*4),()=>{g.font='120px Jua';g.textAlign='center';g.lineWidth=16;g.lineJoin='round';g.strokeStyle=OL;g.strokeText('?',0,0);g.fillStyle='#ffe27a';g.fillText('?',0,0)})}}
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
