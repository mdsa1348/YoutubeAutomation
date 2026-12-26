const HR=[6.95,6.97,7,7.5,8,8,8,8.05,8.08,8.1,8.12,8.15,8.17,8.18,8.25];
const sock=(x,y,s,r=0)=>at(x,y,s,r,()=>{S('#fff',c=>{c.moveTo(-26,-70);c.lineTo(24,-70);c.lineTo(26,6);c.quadraticCurveTo(76,14,70,44);c.quadraticCurveTo(20,58,-20,40);c.closePath()});for(const y of[-52,-28])S('#ef5350',rr(-25,y,50,13,0),0);S('#ef5350',el(58,34,17,14),0)});
const EP={rest:0,
 cast:{
  a:{x:560,y:590,f:12,seed:.15,skin:'#ffd7b5',hair:'#a5492c',style:'spiky',top:'#66bb6a',sleeve:'#66bb6a',
   body(){for(let k=0;k<11;k++)star4(-110+R(k+3)*220,30+R(k+40)*270,17,'#fff59d');S('#e8f5e9',c=>{c.moveTo(-56,-20);c.lineTo(-20,34);c.lineTo(0,10);c.lineTo(20,34);c.lineTo(56,-20);c.closePath()});if(BAG)for(const d of[-1,1]){ink(28,c=>{c.moveTo(d*82,-8);c.lineTo(d*92,320)});ink(19,c=>{c.moveTo(d*82,-8);c.lineTo(d*92,320)},'#1e88e5')}},
   back(){if(BAG)S('#1e88e5',rr(-165,-30,330,320,60))},
   hat(t){if(SOCK)at(20,-292,1,1.35+sin(t*3)*.05,()=>sock(0,0,1.15))}},
  b:{x:1100,y:560,f:-12,seed:.55,skin:'#fbd0ab',hair:'#54352b',style:'bun',lash:1,top:'#ffcc80',body(){S('#ef6c57',c=>{c.moveTo(-86,60);c.lineTo(86,60);c.lineTo(112,340);c.lineTo(-112,340);c.closePath()});for(const d of[-1,1])ink(16,c=>{c.moveTo(d*80,62);c.lineTo(d*66,-14)},'#ef6c57');S('#fff',el(0,130,36,32),0);txt('♥',0,150,54,'#ef6c57')},
   under(){for(const[x,y]of[[-60,-222],[4,-240]])S('#f48fb1',rr(x-34,y-20,66,38,16),4)}}},
 cams:{bed:[650,480,1.45]},
 L:[{cam:'w',a:{e:'sleep',y:640,tilt:-.22},b:{h:[[-150,-60],[150,-60]]},fx:'flailb'},
  {cam:'bed',a:{e:'sleep',y:640,tilt:-.22}},
  {cam:'b',a:{e:'sleep',y:640,tilt:-.22},b:{e:'worry',h:[[-105,95],[150,-130]]}},
  {cam:'bed',a:{e:'sleep',y:665,tilt:-.3}},
  {cam:'b',a:{e:'sleep',y:665,tilt:-.3},b:{e:'angry',h:[[-100,20],[150,-150]]},fx:'jumpb'},
  {cam:'xa',a:{e:'wide',y:590},fx:'shock'},
  {cam:'w',a:{e:'cry',h:[[-150,-90],[150,-90]]},b:{e:'open'},fx:'flaila sweata'},
  {cam:'a',a:{e:'worry',h:[[-150,40],[150,40]]},fx:'aska sweata'},
  {cam:'t',a:{e:'open'},b:{e:'happy',h:[[-185,-10],[105,95]]}},
  {cam:'a',a:{e:'worry',h:[[-140,20],[140,20]]},fx:'aska'},
  {cam:'t',a:{e:'wide'},b:{e:'happy',h:[[-170,-150],[105,95]]}},
  {cam:'w',a:{e:'happy',x:560,to:-420,at:1.5,dur:1.2,h:[[-140,-60],[140,-140]]},b:{e:'happy'},fx:'runa'},
  {cam:'b',a:{hide:1},b:{e:'wide',h:[[-180,-60],[150,-60]]},fx:'markb'},
  {cam:'xa',a:{e:'wide',x:560,cut:1},fx:'shock'},
  {cam:'w',a:{e:'happy',e0:'happy',y:640,tilt:-.2},b:{e:'happy',h:[[-60,40],[60,40]]}}],
 tick(t,s){EPt=t;BAG=s.i>8&&s.i<14||s.i===8&&s.q>.9;SOCK=s.i>4&&s.i<14;if(s.i===14&&t>s.l.e)s.a.e='sleep'},
 bg(){S('#cfe3f7',rr(-200,-130,2000,900,0),0);for(let i=0;i<60;i++)star4(-190+(i%12)*170+(Math.floor(i/12)%2)*85,-90+Math.floor(i/12)*130,13,'#e9f3fd');
  S('#fff',rr(170,70,330,300,14));S('#9bdcff',rr(188,88,294,264,6),4);S('#fff176',el(400,160,38,38),4);S('#fff',el(270,240,54,26),0);S('#fff',el(310,226,40,28),0);ink(9,c=>{c.moveTo(335,88);c.lineTo(335,352);c.moveTo(188,220);c.lineTo(482,220)},'#fff');
  for(const d of[-1,1])S('#ffd166',c=>{c.moveTo(335+d*215,48);c.lineTo(335+d*90,48);c.quadraticCurveTo(335+d*110,230,335+d*190,390);c.lineTo(335+d*225,390);c.closePath()});
  S('#a1887f',rr(1330,120,300,640,10));S('#8d6e63',rr(1352,144,256,600,6),4);S('#ffd34d',el(1376,450,15,15),4);
  S('#b98a5e',rr(905,330,280,20,4));['#ef5350','#42a5f5','#66bb6a','#ffca28','#ab47bc','#26a69a'].forEach((c,i)=>S(c,rr(920+i*36,250+R(i)*20,30,80-R(i)*20,3),4));S('#d9a066',el(1160,298,24,30));
  S('#c9a47c',rr(-200,600,2000,560,0),0);S('#8d5a3b',rr(190,400,740,420,40));S('#a86f4a',rr(222,432,676,380,28),0)},
 back(t,s){at(745,170,1,0,()=>{S('#fff',el(0,0,92,92),9);for(let k=0;k<12;k++)ink(5,c=>{const a=k*PI/6;c.moveTo(74*cos(a),74*sin(a));c.lineTo(82*cos(a),82*sin(a))});const h=mix(HR[Math.max(0,s.i-1)],HR[s.i],ez(s.u/.5));ink(10,c=>{const a=h*PI/6-PI/2;c.moveTo(0,0);c.lineTo(44*cos(a),44*sin(a))});ink(6,c=>{const a=(h%1)*2*PI-PI/2;c.moveTo(0,0);c.lineTo(66*cos(a),66*sin(a))},'#e53935');S(OL,el(0,0,7,7),0)});
  S('#fff',rr(1210,150,100,120,6));S('#e53935',rr(1210,150,100,34,4));txt(s.i>11?'일':'?',1260,250,58,s.i>11?'#e53935':OL);
  S('#fff',rr(330,500,460,170,60))},
 front(t,s){const up=s.a.y>610?0:1,y=mix(655,720,up);S('#5c9ce6',c=>{c.moveTo(170,820);c.lineTo(170,y+30);for(let k=0;k<8;k++)c.quadraticCurveTo(170+k*98+49,y-14+sin(t*2+k)*3,170+(k+1)*98,y+22);c.lineTo(954,820);c.closePath()});S('#fff',rr(160,y+12,800,40,20));
  for(let k=0;k<9;k++)S('#ffe082',el(230+k*82,y+105+(k%2)*34,15,15),0);S('#8d5a3b',rr(150,800,820,360,16));S('#c9a47c',rr(970,860,900,300,0),0)},
 held(t,s,id,h0,h1){if(id==='b'&&s.i===8&&s.q<.9)at(h0[0]-6,h0[1]+10,1,.05*sin(t*7),()=>{ink(9,c=>c.arc(0,-62,24,PI,0));S('#1e88e5',rr(-62,-62,124,130,28));S('#90caf9',rr(-42,0,84,52,12),4)});if(id==='b'&&(s.i===2||s.i===4))at(h1[0],h1[1]-46,1,.12*sin(t*30),()=>{for(const d of[-1,1])S('#ffca28',el(d*26,-44,17,15));S('#ef5350',el(0,0,48,48));S('#fff',el(0,0,35,35),4);ink(5,c=>{c.moveTo(0,-24);c.lineTo(0,0);c.lineTo(s.i===2?-10:-19,s.i===2?18:10)})})}};
var BAG=false,SOCK=false,EPt=0;
