const pill=(x,y,s,r=0)=>at(x,y,s,r,()=>{S('#fff',rr(-46,-34,92,84,10));S('#4fc3a1',rr(-46,-8,92,34,0),4);S('#e57373',rr(-38,-58,76,26,8));S('#fff',rr(-5,-4,10,26,0),0);S('#fff',rr(-13,4,26,10,0),0)});
const cone=(x,y,s,c1)=>at(x,y,s,0,()=>{S('#e2a55a',c=>{c.moveTo(-30,0);c.lineTo(30,0);c.lineTo(0,80);c.closePath()});S(c1,el(0,-14,36,34));S('#fff',el(-12,-26,8,6),0)});
const IC=['#ffb3c7','#b7e4c7','#fff0b3','#c9b6ff','#a5d8ff'];
const EP={
 cast:{
  a:{x:510,y:585,f:12,seed:.2,skin:'#ffdcc0',hair:'#3a2b4f',style:'long',top:'#ff9eb5',lash:1,body(){S('#fff',el(0,-6,62,20));for(let k=0;k<5;k++)S('#fff',el(-80+k*40,150+(k%2)*40,9,9),0)},
   under(){S('#ffd34d',c=>{for(let i=0;i<10;i++){const r=i%2?9:22,a=i*PI/5-PI/2;c.lineTo(88+r*cos(a),-190+r*sin(a))}c.closePath()},4)}},
  b:{x:1090,y:565,f:-12,seed:.7,skin:'#f8cfa8',hair:'#5a3b2a',style:'side',glasses:'#2b2b3a',top:'#ffffff',body(){S('#7fc4b0',c=>{c.moveTo(-46,-20);c.lineTo(0,110);c.lineTo(46,-20);c.closePath()});S('#fff',c=>{c.moveTo(-58,-22);c.lineTo(-84,60);c.lineTo(0,130);c.lineTo(-40,-22);c.closePath()});S('#fff',c=>{c.moveTo(58,-22);c.lineTo(84,60);c.lineTo(0,130);c.lineTo(40,-22);c.closePath()});ink(5,c=>{c.moveTo(0,130);c.lineTo(0,330)});S('#43a047',rr(66,96,14,42,2),0);S('#43a047',rr(52,110,42,14,2),0)}}},
 L:[{cam:'w',a:{e:'cry',x:-160,to:510,at:-.3,dur:1.1,h:[[-60,110],[60,105]]},b:{e:'wide'},fx:'runa'},
  {cam:'b',a:{e:'worry'},b:{e:'worry',h:[[-150,20],[105,95]]}},
  {cam:'a',a:{e:'cry',h:[[-55,105],[55,100]],tilt:.08},fx:'sweata'},
  {cam:'b',b:{h:[[-60,60],[60,40]]}},
  {cam:'a',a:{e:'star',h:[[-60,100],[140,-40]]}},
  {cam:'b',b:{e:'open',h:[[-60,60],[110,-60]]},fx:'askb'},
  {cam:'t',a:{e:'worry',h:[[-130,-90],[130,-90]]},b:{e:'open'}},
  {cam:'xb',a:{e:'worry'},b:{e:'wide'},fx:'shock shakeb'},
  {cam:'t',a:{e:'open'},b:{e:'happy',h:[[-190,20],[105,95]]}},
  {cam:'a',a:{h:[[-105,95],[60,40]]},fx:'aska'},
  {cam:'b',b:{e:'happy',h:[[-120,60],[140,-120]]}},
  {cam:'b',b:{e:'angry',h:[[-100,0],[100,0]]},fx:'nob'},
  {cam:'a',a:{e:'worry',tilt:.1}},
  {cam:'a',a:{e:'star',h:[[-60,30],[60,30]]},fx:'starsa'},
  {cam:'w',a:{e:'happy'},b:{e:'wide',h:[[-150,-150],[150,-150]]},fx:'shakeb markb faintb'}],
 bg(){S('#e9f7f2',rr(-200,-130,2000,900,0),0);S('#43a58a',rr(-200,-130,2000,200,0));S('#fff',rr(610,-40,380,96,18));S('#e53935',rr(640,-6,60,22,3),0);S('#e53935',rr(659,-25,22,60,3),0);txt('약국',830,34,80,'#2f7f6a');
  const cs=['#ff8a80','#80cbc4','#ffd180','#90caf9','#ce93d8','#a5d6a7'];for(const y of[230,370,510]){for(let i=0;i<24;i++){const x=-180+i*82,h=56+R(i+y)*42,w=44+R(i*3+y)*22;if(R(i+y*2)<.4){S(cs[(i*5+y)%6],rr(x,y-h+14,w,h-14,10),4);S('#fff',rr(x+8,y-h,w-16,18,4),4)}else S(cs[(i*7+y)%6],rr(x,y-h,w,h,4),4);S('#fff',rr(x+6,y-h*.5,w-12,14,2),0)}S('#cfa97a',rr(-200,y,2000,20,0))}
  S('#cfe8df',rr(-200,600,2000,500,0),0)},
 front(t,s){S('#fff',rr(-220,690,2040,40,8));S('#8fd0bd',rr(-220,728,2040,420,0));for(let i=0;i<8;i++){S('#fff',rr(-90+i*250,800,60,18,2),0);S('#fff',rr(-69+i*250,779,18,60,2),0)}
  S('#ff8a80',rr(770,620,64,70,8));S('#fff',el(802,618,32,12));for(let k=0;k<3;k++)S('#c9a0ff',el(786+k*16,606-(k%2)*8,11,11),3);if(s.i>8)pill(690,642,.95)},
 held(t,s,id,h0,h1){if(id==='a'&&s.i===4)cone(h1[0],h1[1]-40,1.15,IC[0]);if(id==='b'&&s.i===8)pill(h0[0]-6,h0[1]-34,1.1,.06*sin(t*5));if(id==='b'&&s.i===10)at(h1[0],h1[1]-26,1,0,()=>{S('#fff',el(0,-10,44,26));S('#90caf9',c=>{c.moveTo(-50,-8);c.bezierCurveTo(-40,46,40,46,50,-8);c.closePath()})})},
 over(t,s){if(s.i===2)for(let k=0;k<3;k++)ink(6,c=>{const x=505+(k-1)*120,y=740-20*Math.abs(k-1)-60;for(let m=0;m<5;m++)c.lineTo(x+(m%2?14:-14),y-m*15+sin(t*20+k)*4)},'#e53935');
  if(s.i===6&&s.q>-.2)for(let k=0;k<10;k++){const e=back((s.q+.2-k*.07)/.25);if(s.q+.2>k*.07)cone(395+(k%5)*200,225+(k>4?125:0)+sin(t*3+k)*5,.85*e,IC[k%5])}
  if(s.i===13){const y=235+sin(t*3)*6;S('#fff',el(780,y+60,170,125),5);S('#fff',el(645,y+190,20,16),4);S('#fff',el(612,y+225,12,10),4);S('#e9f6ff',el(780,y+40,82,62),4);S('#8d3b2e',el(780,y,46,24),3);S('#ff6f91',el(792,y-26,13,13),3);S('#7ec8e3',c=>{c.moveTo(690,y+60);c.lineTo(870,y+60);c.lineTo(840,y+128);c.lineTo(720,y+128);c.closePath()})}}};
