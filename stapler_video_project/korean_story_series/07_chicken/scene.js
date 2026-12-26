const EP={
 cast:{
  a:{x:470,y:585,f:12,seed:.25,skin:'#ffdfc6',hair:'#1f2a44',style:'long',lash:1,top:'#b39ddb',body(){for(let k=0;k<9;k++){const x=-100+R(k)*200,y=40+R(k+20)*260;S('#fff',el(x,y,15,15),0);S('#b39ddb',el(x+6,y-4,13,13),0)}S('#ede7f6',el(0,-4,58,17))},
   hat(){S('#f8bbd0',c=>{c.moveTo(-134,-206);c.quadraticCurveTo(0,-262,134,-206);c.lineTo(130,-172);c.quadraticCurveTo(0,-226,-130,-172);c.closePath()});for(const d of[-1,1]){S('#f8bbd0',c=>{c.moveTo(d*52,-236);c.lineTo(d*104,-312);c.lineTo(d*118,-212);c.closePath()});S('#fff',c=>{c.moveTo(d*74,-240);c.lineTo(d*100,-286);c.lineTo(d*106,-226);c.closePath()},0)}}},
  b:{x:1120,y:575,f:-12,seed:.65,skin:'#f3c39a',hair:'#2b2130',style:'none',top:'#fffdf5',sleeve:'#fffdf5',glove:'#ffb300',brow:9,
   body(t){S('#fff3d0',el(0,190,108,140),4);for(let k=0;k<3;k++)ink(5,c=>{for(let m=0;m<3;m++)c.arc(-40+m*40,120+k*46,18,0,PI)},'#ecd9a0');S('#e53935',c=>{c.moveTo(-60,4);c.quadraticCurveTo(0,44,60,4);c.lineTo(70,34);c.quadraticCurveTo(0,82,-70,34);c.closePath()},4)},
   head(t,q,fc){const w=sin(t*7)*.06;for(const[x,y,r]of[[-46,-322,36],[4,-346,44],[54,-322,36]])S('#e53935',el(x+w*60,y,r,r*1.15));S('#fffdf5',c=>{c.moveTo(-168,20);c.bezierCurveTo(-215,-340,215,-340,168,20);c.quadraticCurveTo(0,60,-168,20)});for(const d of[-1,1]){S('#fff',el(-12+d*58,-256,24,26));S(OL,el(-18+d*58,-254,10,12),0)}S('#ffb300',c=>{c.moveTo(-52,-226);c.quadraticCurveTo(-12,-256,28,-226);c.lineTo(-12,-184);c.closePath()});
    g.save();g.scale(.84,.84);g.translate(0,-4);S('#3b2230',el(0,-92,136,112),0);g.beginPath();g.ellipse(0,-92,130,106,0,0,2*PI);g.clip();fc();g.restore();ink(6,c=>c.ellipse(0,-81,112,92,0,0,2*PI))}}},
 cams:{door:[760,440,1.2],in:[520,440,1.45]},
 L:[{cam:'a',a:{e:'worry',h:[[-55,110],[55,105]]},b:{hide:1}},
  {cam:'in',a:{e0:'worry',e:'open',h:[[-105,95],[130,-80]]},b:{hide:1},fx:'aska'},
  {cam:'out',a:{},b:{hide:1}},
  {cam:'a',a:{e:'star',h:[[-60,30],[60,30]]},b:{hide:1},fx:'aska'},
  {cam:'out',a:{},b:{hide:1}},
  {cam:'in',a:{e:'star',h:[[-150,-130],[150,-130]]},b:{hide:1},fx:'jumpa starsa'},
  {cam:'w',a:{e:'wide',h:[[-150,-60],[150,-60]]},b:{e:'happy',h:[[-150,-90],[150,-90]]},fx:'marka shakea'},
  {cam:'b',a:{e:'wide'},b:{e:'happy',h:[[-160,-60],[105,95]]},fx:'bowb'},
  {cam:'a',a:{e:'wide',h:[[-105,95],[170,-40]]}},
  {cam:'b',b:{e:'worry',h:[[-150,-40],[150,-40]]},fx:'nob sweatb'},
  {cam:'t',a:{e:'star'},b:{e:'happy',h:[[-190,20],[105,95]]}},
  {cam:'a',a:{e:'happy',h:[[-60,50],[150,-70]]},fx:'starsa jumpa'},
  {cam:'b',a:{e:'open'},b:{e:'worry',tilt:-.1}},
  {cam:'a',a:{e:'open'},fx:'aska'},
  {cam:'t',a:{e:'wide'},b:{e:'cry',h:[[-60,40],[60,40]]},fx:'spot'}],
 tick(t,s){OPEN=s.i<5?0:s.i===5?ez((t-s.l.e-.15)/.6):1;const c=EP.cams;c.out=[1150,440,1.45];if(s.i===2||s.i===4){s.b.hide=0;s.b.hid=1}if(s.i===5&&OPEN>0)s.b.hide=0;s.A=s.A},
 bg(){S('#ffe0b8',rr(-200,-130,980,900,0),0);for(let i=0;i<7;i++)ink(4,c=>{c.moveTo(-180+i*150,-130);c.lineTo(-180+i*150,600)},'#ffd19a');S('#5b6a8c',rr(780,-130,1100,900,0),0);
  S('#8d6e63',rr(-140,130,300,190,8));S('#263238',rr(-122,148,264,154,4),4);S('#ffca80',el(-60,440,70,30),0);
  S('#fff',rr(330,100,250,190,8));S('#1f2a55',rr(346,116,218,158,4),4);S('#fff59d',el(500,170,24,24),0);for(let i=0;i<8;i++)star4(360+R(i)*190,130+R(i+7)*120,6);
  S('#ef9a9a',rr(-160,430,420,340,50));S('#f5b5b5',rr(-130,460,360,300,34),0);
  for(let i=0;i<4;i++)S('#46546f',rr(850+i*250,-60,200,30,10),4);S('#ffe9a3',el(1240,40,60,26));S('#7c8cb0',rr(1370,180,190,560,6));S('#46546f',el(1395,470,13,13));txt('702',1465,260,50,'#fff');S('#fff',rr(910,190,120,64,8));txt('701',970,240,48,OL);
  S('#c98f5b',rr(-200,690,980,500,0),0);S('#8390ab',rr(780,690,1100,500,0),0)},
 back(t,s){},
 front(t,s){const o=OPEN;S('#6d4c41',rr(700,150,30,560,4));S('#6d4c41',rr(700,140,150,30,4));S('#6d4c41',rr(826,150,30,560,4));
  if(o<1){const w=mix(96,14,o);S('#a1665e',rr(730,170,w,540,4));if(o<.4){S('#c98a80',rr(745,200,w-30,200,4),4);S('#ffd34d',el(730+w-14,460,11,11),4);S('#fff',el(778,260,13,13),4)}}else S('#a1665e',rr(730,170,14,540,3));
  if(s.i===1||s.i===2){const p=(t*2)%1;g.globalAlpha=s.i===1&&s.u<1.3?1:0;at(880,300,1,0,()=>{S('#fff',rr(-22,-34,44,68,8),4);S('#e53935',el(0,0,12,12),4)});for(let k=0;k<3;k++)ink(6,c=>c.arc(778,250,60+k*34+p*20,-.5,.5),'#ffcf33'),ink(6,c=>c.arc(778,250,60+k*34+p*20,PI-.5,PI+.5),'#ffcf33');g.globalAlpha=1}
  S('#8d5a3b',rr(-220,722,930,440,8));S('#a9714b',rr(-220,712,930,32,8));S('#5a6786',rr(860,722,1000,440,8));S('#6f7da0',rr(860,712,1000,32,8));
  if(s.i>10)BOX(610,668,.95)},
 held(t,s,id,h0,h1){if(id==='b'&&s.i===10)BOX(h0[0]-20,h0[1]-30,1.1)},
 over(t,s){if(s.i===14&&s.q>.4){const y=250+sin(t*3)*6;g.globalAlpha=ez((s.q-.4)/.4);S('#fff',el(800,y,165,100),5);S('#fff',el(925,y+95,17,13),4);for(const d of[-1,1])at(800+d*66,y+20,.9,0,()=>{S('#e53935',el(0,-56,16,17),4);S('#fff8e1',el(0,0,48,46),5);S(OL,el(-15,-8,5,7),0);S(OL,el(15,-8,5,7),0);S('#ffb300',c=>{c.moveTo(-10,4);c.lineTo(10,4);c.lineTo(0,19);c.closePath()},4)});txt('♥',800,y-30,56,'#e53935');g.globalAlpha=1}}};
var OPEN=0;
const BOX=(x,y,s)=>at(x,y,s,0,()=>{S('#e53935',rr(-74,-44,148,92,8));S('#fff',el(0,2,40,32),4);txt('치킨',0,16,34,'#e53935');for(const d of[-32,0,32])S('#d98b3a',el(d,-52,24,20),4);S('#fff',rr(-78,-46,156,16,4),4)});
