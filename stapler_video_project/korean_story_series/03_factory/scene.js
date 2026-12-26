const UP=[[-105,95],[150,-120]];
const hard=c=>()=>{S(c,q=>{q.moveTo(-128,-178);q.bezierCurveTo(-130,-330,130,-330,128,-178);q.closePath()});S(c,rr(-24,-306,48,122,18),4);S(c,rr(-158,-196,316,30,15));S('#fff',rr(-26,-226,52,30,6),3)};
const boots=(x,y,s,r=0)=>at(x,y,s,r,()=>{for(const d of[-34,34]){S('#3f8f5b',c=>{c.moveTo(d-24,-80);c.lineTo(d+20,-80);c.lineTo(d+22,10);c.quadraticCurveTo(d+56,16,d+54,46);c.lineTo(d-26,46);c.closePath()});S('#f4d35e',rr(d-28,-88,52,18,8),4);S('#26543a',rr(d-28,38,84,16,6),4)}});
const gloves=(x,y,s,r=0)=>at(x,y,s,r,()=>{for(const d of[-34,34]){S('#fff',c=>{c.moveTo(d-24,50);c.lineTo(d-28,-10);c.lineTo(d-26,-56);c.quadraticCurveTo(d-18,-68,d-11,-56);c.lineTo(d-9,-66);c.quadraticCurveTo(d,-78,d+7,-66);c.lineTo(d+10,-56);c.quadraticCurveTo(d+20,-64,d+24,-50);c.lineTo(d+26,50);c.closePath()});S('#ff7043',rr(d-26,-14,52,34,8),3);S('#5b8def',rr(d-27,40,54,18,6),4)}});
const EP={
 cast:{
  a:{x:520,y:580,f:12,seed:.1,skin:'#c98d5e',hair:'#231a1c',style:'short',top:'#4a78b5',brow:9,mous:1,hat:hard('#ffd23f'),
   body(){for(const d of[-1,1])S('#ff7a2f',c=>{c.moveTo(d*50,-20);c.lineTo(d*108,2);c.lineTo(d*120,340);c.lineTo(d*6,340);c.lineTo(d*6,80);c.closePath()});S('#fdf39a',rr(-122,150,244,30,0),4);S('#fff',rr(-92,60,70,40,5),4);txt('라힘',-57,91,30,OL)}},
  b:{x:1090,y:565,f:-12,seed:.6,skin:'#f3c39a',hair:'#4a4048',style:'short',top:'#7b8794',brow:13,wrinkle:1,hat:hard('#ffffff'),
   body(){S('#5d6873',c=>{c.moveTo(-58,-20);c.lineTo(0,56);c.lineTo(58,-20);c.lineTo(30,-28);c.lineTo(-30,-28);c.closePath()});ink(5,c=>{c.moveTo(0,56);c.lineTo(0,330)});ink(5,c=>{c.moveTo(-34,-14);c.quadraticCurveTo(-20,90,20,96)},'#e53935');S('#ffd34d',el(24,104,17,14),4);S('#fff',rr(52,60,66,38,5),4);txt('반장',85,89,28,OL)}}},
 L:[{cam:'a',a:{e:'happy',h:UP},fx:'wavea'},
  {cam:'b',a:{e:'happy'},b:{e:'happy',h:[[-170,20],[105,95]]}},
  {cam:'b',b:{h:[[-165,-40],[105,95]]}},
  {cam:'a',a:{e:'star',h:[[-105,95],[120,-95]]},fx:'starsa'},
  {cam:'t',a:{e:'happy',h:[[-40,60],[165,20]]},b:{e:'wide'}},
  {cam:'xb',b:{e:'wide',h:[[-150,-20],[150,-20]]},fx:'shock'},
  {cam:'a',a:{e:'worry'},fx:'bowa sweata'},
  {cam:'b',b:{e:'angry',h:[[-150,-60],[150,-60]]},fx:'flailb'},
  {cam:'a',a:{e:'worry',h:[[-60,40],[60,40]]},fx:'sweata'},
  {cam:'b',b:{h:[[-60,20],[60,20]]}},
  {cam:'a',a:{e:'star',h:[[-105,95],[155,-30]]},fx:'marka starsa'},
  {cam:'t',a:{e:'happy'},b:{e:'happy',h:[[-120,-110],[105,95]]},fx:'jumpb'},
  {cam:'w',a:{e:'star'},b:{e:'happy',h:[[-105,95],[140,-150]]}},
  {cam:'w',a:{e:'happy',x:520,to:1950,at:.3,dur:1.5,h:[[-140,-120],[140,-140]]},b:{e:'wide'},fx:'runa'},
  {cam:'b',a:{hide:1},b:{e:'wide',h:[[-170,-20],[150,-170]]},fx:'jumpb markb'}],
 bg(){S('#c8d3dc',rr(-200,-130,2000,900,0),0);for(let i=0;i<14;i++)ink(3,c=>{c.moveTo(-200+i*150,-130);c.lineTo(-200+i*150,600)},'#b3c0cb');
  for(const x of[-60,1230]){S('#7a8794',rr(x,110,300,190,10));for(let i=0;i<6;i++)S('#bfe6ff',rr(x+14+(i%3)*93,124+(i>2?86:0),84,76,4),3)}
  S('#e8b04a',rr(-200,30,2000,34,0));ink(7,c=>{c.moveTo(800,64);c.lineTo(800,150)});S('#e53935',rr(760,140,80,50,8));ink(9,c=>c.arc(800,215,26,-1.2,2.6));
  S('#f4c430',rr(640,270,320,150,10));txt('안전 제일',800,362,64,OL);
  S('#5f87a8',rr(-160,380,420,340,16));S('#87b0cf',rr(-130,410,200,120,10));S('#e53935',el(150,440,20,20));S('#43a047',el(210,440,20,20));
  S('#9a6b3f',rr(1330,430,400,26,4));S('#9a6b3f',rr(1330,570,400,26,4));for(let i=0;i<4;i++){S('#d9a566',rr(1345+i*92,360,80,70,4));S('#c98f4e',rr(1345+i*92,500,80,70,4))}
  S('#8c98a4',rr(-200,640,2000,500,0),0)},
 back(t,s){for(const[x,y,r,d]of[[50,600,56,1],[150,630,40,-1.4]])at(x,y,1,t*d,()=>{S('#aab4bf',c=>{for(let i=0;i<20;i++){const a=i*PI/10,q=i%2?r:r*1.25;c.lineTo(q*cos(a-.1),q*sin(a-.1));c.lineTo(q*cos(a+.1),q*sin(a+.1))}c.closePath()});S('#5d6873',el(0,0,r*.3,r*.3))});
  if(s.i===12){const e=sin(t*50)*.1;at(800,235,1.25,e,()=>S('#ffcf33',c=>{c.arc(0,0,36,PI,0);c.lineTo(46,34);c.lineTo(-46,34);c.closePath()}))}},
 front(t){S('#3e4650',rr(-220,700,2040,42,10));for(let i=0;i<22;i++){const x=-220+((i*100-t*70)%2200+2200)%2200;ink(5,c=>{c.moveTo(x,702);c.lineTo(x-14,740)},'#6b7580')}
  for(let i=0;i<5;i++){const x=-250+((i*440-t*70)%2200+2200)%2200;S('#d9a566',rr(x,630,110,72,5));S('#f2dfa8',rr(x+44,630,22,72,0),3)}
  S('#ffcf33',rr(-220,742,2040,420,0));for(let i=0;i<24;i++)S('#3e4650',c=>{const x=-240+i*90;c.moveTo(x,800);c.lineTo(x+40,742);c.lineTo(x+80,742);c.lineTo(x+40,800);c.closePath()},0)},
 held(t,s,id,h0,h1){if(id==='a'){if(s.i===4)boots(h1[0]+10,h1[1]-10,1.05,.05*sin(t*5));if(s.i===10)gloves(h1[0],h1[1]-45,1,.1*sin(t*6))}if(id==='b'&&s.i===5)boots(h0[0]+6,h0[1]-30,.75);if(id==='b'&&(s.i===11))gloves(h0[0],h0[1]-45,.9)}};
