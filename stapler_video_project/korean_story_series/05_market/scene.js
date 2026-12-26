const PR=['?','50,000','50,000','50,000','40,000','40,000','30,000','30,000','20,000'];
const hat=(x,y,s,r=0)=>at(x,y,s,r,()=>{S('#e53965',el(0,0,150,30));S('#e53965',c=>{c.moveTo(-88,0);c.bezierCurveTo(-92,-120,92,-120,88,0);c.quadraticCurveTo(0,24,-88,0)});S('#ffe27a',c=>{c.moveTo(-89,-20);c.quadraticCurveTo(0,8,89,-20);c.lineTo(88,2);c.quadraticCurveTo(0,28,-88,2);c.closePath()},4);S('#fff',el(62,-14,17,17),4);S('#ffb300',el(62,-14,7,7),0)});
const EP={
 cast:{
  a:{x:520,y:590,f:12,seed:.3,skin:'#f3c7a2',hair:'#b9a7c9',curl:'#d9cce6',style:'perm',browCol:'#8d7a9e',wrinkle:1,glasses:'#c2185b',top:'#8e4fa8',
   body(){for(let k=0;k<14;k++){const x=-110+R(k)*220,y=20+R(k+30)*280;for(let m=0;m<5;m++)S('#ffd6e7',el(x+11*cos(m*1.257),y+11*sin(m*1.257),7,7),0);S('#ffca28',el(x,y,6,6),0)}ink(9,c=>c.arc(0,-26,66,.15*PI,.85*PI),'#fff6d6')},
   hat(t,q){if(EPi>=12)hat(0,-205,1.05,-.06)}},
  b:{x:1095,y:565,f:-12,seed:.5,skin:'#f6cda6',hair:'#e8b24a',browCol:'#a87420',style:'side',top:'#26a69a',body(){S('#fff',rr(-60,70,120,80,10),4);txt('SALE',0,126,46,'#e53935');S('#37474f',rr(-120,200,240,60,8))},
   under(){ink(8,c=>c.arc(0,-130,124,1.0*PI,1.9*PI),'#37474f');S('#37474f',el(-122,-104,20,26));ink(6,c=>{c.moveTo(-118,-84);c.quadraticCurveTo(-100,-20,-66,-26)},'#37474f');S('#37474f',el(-62,-26,11,9),0)}}},
 L:[{cam:'w',a:{h:[[-105,95],[190,-10]]},b:{e:'happy'}},
  {cam:'b',b:{e:'happy',h:[[-160,-30],[105,95]]}},
  {cam:'xa',a:{e:'wide'},fx:'shock'},
  {cam:'a',a:{e:'star',h:[[-40,40],[40,40]]},fx:'starsa'},
  {cam:'b',b:{e:'worry',h:[[-150,-60],[105,95]]},fx:'sweatb'},
  {cam:'a',a:{e:'angry',h:[[-105,95],[150,-60]]},fx:'noda'},
  {cam:'b',b:{e:'cry',h:[[-150,-80],[120,-100]]},fx:'sweatb'},
  {cam:'w',a:{e:'smirk',x:520,to:-60,at:.5,dur:1.6},b:{e:'wide'},fx:'runa'},
  {cam:'w',a:{x:-60,cut:1},b:{e:'wide',h:[[-190,-60],[150,-150]]},fx:'jumpb markb'},
  {cam:'a',a:{e:'happy',h:[[-120,-90],[120,-90]]},fx:'jumpa starsa'},
  {cam:'b',b:{e:'happy',h:[[-150,-30],[150,-30]]}},
  {cam:'a',a:{e:'open',h:[[-105,95],[150,-50]]}},
  {cam:'a',a:{e:'happy',h:[[-125,-40],[125,-40]]},fx:'starsa'},
  {cam:'b',a:{e:'happy'},b:{e:'star',h:[[-120,-110],[120,-110]]}},
  {cam:'a',a:{e:'star',h:[[-60,40],[155,-90]]},fx:'marka'},
  {cam:'t',a:{e:'happy'},b:{e:'cry',h:[[-128,-150],[128,-150]]},fx:'spot'}],
 tick(t,s){EPi=s.i;if(s.a.e==='smirk')s.a.e=s.q>.6?'happy':'angry'},
 bg(){let q=g.createLinearGradient(0,-130,0,700);q.addColorStop(0,'#8fd3ff');q.addColorStop(1,'#fff3d6');g.fillStyle=q;g.fillRect(-200,-130,2000,900);
  for(let i=0;i<9;i++){const x=-200+i*225;S(['#f7c59f','#efefd0','#9ad1d4','#f4a6a6'][i%4],rr(x,150-R(i)*70,215,560,0),4);S(['#e4572e','#17bebb','#ffc914','#76b041'][i%4],rr(x+12,250,190,54,6),4);txt(['옷','신발','가방','모자','김밥','꽃','시계','과일','양말'][i],x+107,293,42,'#fff');S('#bfe3f2',rr(x+30,330,155,150,6),4)}
  S('#d9c7a8',rr(-200,560,2000,600,0),0);
  for(let i=0;i<12;i++)S(i%2?'#fff':'#26a69a',c=>{const x=760+i*88;c.moveTo(x,-130);c.lineTo(x+88,-130);c.lineTo(x+88,70);c.arc(x+44,70,44,0,PI);c.closePath()});
  ink(14,c=>{c.moveTo(800,190);c.lineTo(1800,190)});ink(7,c=>{c.moveTo(800,190);c.lineTo(1800,190)},'#cfd8dc');
  ['#ff8a80','#ffd54f','#81d4fa','#ce93d8','#a5d6a7','#ffab91'].forEach((c1,i)=>{const x=870+i*150;ink(5,c=>{c.moveTo(x,190);c.lineTo(x,216)});S(c1,c=>{c.moveTo(x-22,216);c.lineTo(x-68,250);c.lineTo(x-50,292);c.lineTo(x-36,284);c.lineTo(x-38,390);c.lineTo(x+38,390);c.lineTo(x+36,284);c.lineTo(x+50,292);c.lineTo(x+68,250);c.lineTo(x+22,216);c.quadraticCurveTo(x,236,x-22,216)})})},
 front(t,s){S('#c98f4e',rr(690,690,1150,44,8));S('#a86f38',rr(690,732,1150,420,0));for(let i=0;i<9;i++)S(['#ff8a80','#fff59d','#90caf9','#c5e1a5'][i%4],rr(1240+(i%4)*92,660-Math.floor(i/4)*32,86,32,8),4);
  if(s.i<12||s.i>12){S('#8d6e63',rr(782,590,20,104,4));S('#efe0c8',el(792,590,50,34));if(s.i<12)hat(792,580,.85);else at(792,580,.85,0,()=>{S('#42a5f5',el(0,0,150,30));S('#42a5f5',c=>{c.moveTo(-88,0);c.bezierCurveTo(-92,-120,92,-120,88,0);c.quadraticCurveTo(0,24,-88,0)});S('#fff',c=>{c.moveTo(-89,-20);c.quadraticCurveTo(0,8,89,-20);c.lineTo(88,2);c.quadraticCurveTo(0,28,-88,2);c.closePath()},4)})}
  const p=PR[Math.min(s.i,8)-(s.i&&s.i<9&&s.q<0&&s.i!==0?1:0)]||'?';S('#fffde7',rr(700,730,190,84,8));txt(p+(p==='?'?'':'원'),795,788,p==='?'?64:42,'#d32f2f')},
 held(t,s,id,h0,h1){if(id==='a'&&s.i===11)at(h1[0],h1[1]-30,1,.1*sin(t*6),()=>{for(let k=0;k<2;k++)at(k*14,-k*12,1,k*.12,()=>{S('#a5d6a7',rr(-60,-32,120,60,5),4);S('#66bb6a',el(0,-2,17,17),3);txt('10000',0,24,17,OL)})});
  if(id==='b'&&s.i===10){at(h0[0]-4,h0[1]-34,1,-.1,()=>{S('#5c6bc0',rr(-46,-30,92,60,8),4);S('#ffe082',rr(-34,-10,22,17,3),0)});at(h1[0]+4,h1[1]-34,1,.1,()=>{S('#a5d6a7',rr(-54,-28,108,56,5),4);S('#66bb6a',el(0,0,16,16),3)})}}};
var EPi=0;
