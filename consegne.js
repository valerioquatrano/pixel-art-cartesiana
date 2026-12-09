/* 20 consegne della vernice in più (Valerio, 9/12/2026: «aerei che passano, un furgoncino, una spider, animali che possono portarlo… altre 20»).
   Usa le funzioni di index.html (rr, circ, poly, linea, secchio, tween…). Ogni portatore è disegnato col muso verso destra, piedi in y=0. */
'use strict';
const S_='#2C2C2C';
function ov(x,y,rx,ry,col,rot,lw){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2);if(col){g.fillStyle=col;g.fill();}g.lineWidth=lw||3;g.strokeStyle=S_;g.stroke();}
function occhio(x,y,r){r=r||6;circ(x,y,r,'#fff',S_,2);circ(x+r*.3,y,r*.5,S_);}
function zampa(x,y,w,h,col,a){g.save();g.translate(x,y);g.rotate(a||0);rr(-w/2,0,w,h,w*.4,col,S_,2.5);g.restore();}
function ruota(x,y,r,a){circ(x,y,r,'#374151',S_,3);circ(x,y,r*.45,'#E5E7EB',S_,2);for(let k=0;k<3;k++){const q=a+k*2.1;linea(x,y,x+Math.cos(q)*r*.45,y+Math.sin(q)*r*.45,S_,2);}}
/* tipo: terra (arriva e frena), salto (a balzi), volo (passa e lascia cadere), alto (scende dall'alto). b = dove sta il secchio */
const PORTATORI={
 aereo:{tipo:'volo',b:[0,16],d(t,w){ov(0,-18,52,17,'#E5372D');poly([[-40,-26],[-60,-52],[-44,-52],[-24,-30]],'#E5372D',S_,3);poly([[-4,-18],[20,-18],[-12,22],[-32,22]],'#F7F7F7',S_,3);circ(22,-22,9,'#BAE6FD',S_,2.5);circ(22,-22,4,'#F2C79B',S_,1.5);ov(54,-18,5,4+Math.abs(Math.sin(t*40))*26,'#9CA3AF',0,2);}},
 elicottero:{tipo:'alto',b:[0,34],d(t,w){linea(0,-8,0,30,S_,2.5);linea(-50,-30,-88,-40,S_,8);ov(-92,-40,4,4+Math.abs(Math.sin(t*35))*18,'#9CA3AF',0,2);ov(0,-34,42,28,'#2563EB');ov(14,-38,20,17,'#BAE6FD');circ(14,-36,7,'#F2C79B',S_,2);linea(0,-62,0,-72,S_,5);rr(-Math.abs(Math.cos(t*28))*70-4,-78,Math.abs(Math.cos(t*28))*140+8,8,4,'#374151',S_,2);linea(-24,-8,-24,2,S_,4);linea(24,-8,24,2,S_,4);linea(-38,3,40,3,S_,5);}},
 furgoncino:{tipo:'terra',b:[-18,-92],d(t,w){rr(-56,-76,76,62,8,'#047857',S_,3);rr(20,-56,40,42,10,'#047857',S_,3);rr(28,-50,24,20,5,'#BAE6FD',S_,2.5);circ(40,-38,7,'#F2C79B',S_,2);rr(-44,-64,52,26,5,'#F7F7F7',S_,2.5);ruota(-34,-12,13,w);ruota(38,-12,13,w);circ(58,-24,4,'#FDE047',S_,1.5);}},
 spider:{tipo:'terra',b:[-46,-44],d(t,w){linea(-84,-30,-104,-30,S_,3);linea(-80,-18,-96,-18,S_,3);poly([[-64,-14],[-62,-34],[-20,-38],[-6,-52],[2,-36],[44,-34],[68,-24],[68,-14]],'#E5372D',S_,3);circ(-14,-48,10,'#F2C79B',S_,2.5);poly([[-24,-52],[-14,-64],[-4,-52]],'#111827',S_,2);linea(-14,-56,-34,-60,'#FACC15',5);ruota(-38,-13,13,w);ruota(42,-13,13,w);circ(64,-24,4,'#FDE047',S_,1.5);}},
 mongolfiera:{tipo:'alto',b:[26,0],d(t,w){circ(0,-100,46,'#7C3AED',S_,3);ov(0,-100,26,46,'#FACC15');ov(0,-100,9,46,'#E5372D');linea(-26,-62,-16,-18,S_,2.5);linea(26,-62,16,-18,S_,2.5);rr(-19,-20,38,24,6,'#B45309',S_,3);circ(0,-28,9,'#F2C79B',S_,2.5);}},
 razzo:{tipo:'volo',b:[0,14],d(t,w){const f=1+Math.sin(t*38)*.25;poly([[-44,-32],[-44-42*f,-20],[-44,-8]],'#F97316',S_,2.5);poly([[-44,-27],[-44-22*f,-20],[-44,-13]],'#FDE047');poly([[-44,-34],[-60,-52],[-26,-36]],'#2563EB',S_,3);poly([[-44,-6],[-60,12],[-26,-4]],'#2563EB',S_,3);rr(-44,-36,66,32,10,'#F7F7F7',S_,3);poly([[22,-36],[52,-20],[22,-4]],'#E5372D',S_,3);circ(0,-20,10,'#BAE6FD',S_,3);}},
 disco:{tipo:'alto',b:[0,18],d(t,w){ov(0,-38,22,22,'#BAE6FD');circ(0,-42,10,'#86EFAC',S_,2.5);circ(-4,-44,2.5,S_);circ(4,-44,2.5,S_);ov(0,-24,58,17,'#9CA3AF');for(let k=-2;k<=2;k++)circ(k*21,-20,4.5,(Math.floor(t*6)+k)%2?'#FDE047':'#E5372D',S_,1.5);}},
 trattore:{tipo:'terra',b:[62,-42],d(t,w){rr(-30,-48,66,30,6,'#E5372D',S_,3);rr(-36,-88,38,44,5,'#E5372D',S_,3);rr(-30,-82,26,24,3,'#BAE6FD',S_,2);circ(-17,-68,8,'#F2C79B',S_,2);rr(20,-68,7,20,2,'#374151',S_,2);circ(25,-78-(t*30)%14,6,'#D1D5DB',S_,1.5);poly([[40,-24],[58,-34],[76,-32],[74,-18],[46,-16]],'#FACC15',S_,3);ruota(-26,-22,23,w*.6);ruota(34,-12,12,w);}},
 tartaruga:{tipo:'terra',b:[-4,-72],d(t,w){const p=Math.sin(w*1.5)*.4;for(const x of[-26,22])zampa(x,-18,14,18,'#84CC16',x<0?p:-p);ov(46,-30,16,14,'#84CC16');occhio(51,-34,5);linea(46,-24,58,-25,S_,2);g.beginPath();g.ellipse(-4,-18,44,40,0,Math.PI,0);g.closePath();g.fillStyle='#166534';g.fill();g.lineWidth=3;g.strokeStyle=S_;g.stroke();for(const [x,y] of [[-24,-30],[0,-42],[24,-30],[0,-27]])circ(x-4,y,8,'#4ADE80',S_,2);rr(-50,-20,92,8,4,'#4ADE80',S_,2.5);}},
 orso:{tipo:'terra',b:[40,-62],d(t,w){const p=Math.sin(w)*.45;zampa(-12,-30,18,30,'#78350F',p);zampa(14,-30,18,30,'#78350F',-p);ov(0,-50,28,34,'#92400E');ov(6,-46,15,21,'#D9A066');circ(-4,-108,10,'#92400E',S_,3);circ(30,-108,10,'#92400E',S_,3);circ(13,-90,23,'#92400E',S_,3);ov(22,-82,12,9,'#D9A066');circ(28,-86,4,S_);circ(8,-96,3,S_);circ(22,-96,3,S_);linea(12,-62,36,-52,S_,13);linea(12,-62,36,-52,'#92400E',8);}},
 canguro:{tipo:'salto',b:[22,-40],d(t,w){g.beginPath();g.moveTo(-16,-34);g.quadraticCurveTo(-58,-30,-74,-2);g.lineWidth=17;g.lineCap='round';g.strokeStyle=S_;g.stroke();g.lineWidth=12;g.strokeStyle='#D97706';g.stroke();ov(0,-48,22,34,'#D97706',.3);ov(0,-16,17,15,'#D97706');rr(-2,-8,40,10,5,'#B45309',S_,2.5);ov(12,-98,6,18,'#D97706',-.25);ov(28,-96,6,18,'#D97706',.3);ov(24,-78,17,14,'#D97706');occhio(28,-82,5);circ(40,-76,3.5,S_);ov(9,-38,14,13,'#FDE68A');linea(12,-58,26,-48,S_,7);}},
 elefante:{tipo:'terra',b:[84,-100],d(t,w){const p=Math.sin(w)*.35;for(const [x,k] of [[-34,1],[-14,-1],[10,1],[28,-1]])zampa(x,-30,16,30,'#94A3B8',p*k);ov(-8,-54,46,32,'#94A3B8');linea(-52,-60,-64,-42,S_,4);circ(36,-68,25,'#94A3B8',S_,3);ov(24,-68,15,23,'#CBD5E1',-.2);g.beginPath();g.moveTo(54,-62);g.quadraticCurveTo(86,-52,84,-96);g.lineCap='round';g.lineWidth=17;g.strokeStyle=S_;g.stroke();g.lineWidth=12;g.strokeStyle='#94A3B8';g.stroke();occhio(46,-76,5);poly([[48,-56],[66,-50],[50,-48]],'#fff',S_,2);}},
 giraffa:{tipo:'terra',b:[56,-112],d(t,w){const p=Math.sin(w)*.3;for(const [x,k] of [[-28,1],[-14,-1],[6,1],[18,-1]])zampa(x,-46,9,46,'#FACC15',p*k);ov(-6,-56,32,20,'#FACC15');poly([[8,-66],[28,-142],[44,-138],[26,-56]],'#FACC15',S_,3);ov(46,-142,19,12,'#FACC15',.25);linea(36,-152,34,-166,S_,4);linea(46,-153,48,-167,S_,4);circ(34,-168,4,'#92400E',S_,1.5);circ(48,-169,4,'#92400E',S_,1.5);occhio(46,-146,4.5);for(const [x,y] of [[-18,-60],[0,-48],[6,-64],[20,-84],[26,-106],[32,-126]])circ(x,y,5,'#92400E');linea(-36,-60,-48,-38,S_,3.5);}},
 scimmia:{tipo:'volo',b:[18,4],d(t,w){linea(-4,-86,-30,-190,'#166534',6);g.beginPath();g.moveTo(-14,-24);g.quadraticCurveTo(-52,-14,-40,-48);g.lineWidth=6;g.strokeStyle='#78350F';g.stroke();ov(-2,-34,17,22,'#78350F');ov(0,-30,9,13,'#E8B890');linea(2,-46,-4,-86,S_,9);linea(2,-46,-4,-86,'#78350F',5);circ(-16,-62,8,'#E8B890',S_,2.5);circ(22,-62,8,'#E8B890',S_,2.5);circ(3,-62,18,'#78350F',S_,3);ov(5,-58,13,11,'#E8B890');circ(0,-62,3,S_);circ(10,-62,3,S_);linea(0,-53,11,-53,S_,2);linea(6,-34,18,-4,S_,7);zampa(-10,-16,9,18,'#78350F',.5);zampa(6,-16,9,18,'#78350F',-.5);}},
 rana:{tipo:'salto',b:[0,-80],d(t,w){ov(-24,-10,20,10,'#16A34A',-.4);ov(26,-8,17,8,'#16A34A',.4);ov(0,-26,34,24,'#22C55E');ov(4,-20,20,13,'#BBF7D0');circ(-12,-50,13,'#22C55E',S_,3);circ(20,-50,13,'#22C55E',S_,3);occhio(-10,-52,8);occhio(22,-52,8);g.beginPath();g.arc(6,-36,16,.2,Math.PI-.2);g.lineWidth=3;g.strokeStyle=S_;g.stroke();}},
 coniglio:{tipo:'salto',b:[30,-40],d(t,w){circ(-30,-30,11,'#fff',S_,3);ov(-6,-30,24,25,'#F3F4F6');rr(-20,-9,36,10,5,'#fff',S_,2.5);ov(4,-98,8,26,'#F3F4F6',-.2);ov(4,-96,3.5,17,'#F9A8D4',-.2);ov(24,-98,8,26,'#F3F4F6',.25);ov(24,-96,3.5,17,'#F9A8D4',.25);circ(14,-62,20,'#fff',S_,3);occhio(18,-66,5);circ(33,-58,4,'#F472B6',S_,1.5);rr(26,-52,8,8,1,'#fff',S_,2);linea(8,-38,28,-40,S_,8);linea(8,-38,28,-40,'#F3F4F6',4);}},
 mucca:{tipo:'terra',b:[-12,-88],d(t,w){const p=Math.sin(w)*.35;for(const [x,k] of [[-30,1],[-14,-1],[10,1],[24,-1]])zampa(x,-30,10,30,'#fff',p*k);ov(2,-30,14,10,'#F9A8D4');ov(-4,-52,42,27,'#fff');ov(-18,-58,13,10,'#111827',.4,1);ov(14,-44,10,8,'#111827',-.3,1);linea(-44,-62,-56,-34,S_,3.5);circ(-56,-32,5,'#111827');circ(40,-68,20,'#fff',S_,3);poly([[30,-84],[24,-100],[38,-87]],'#FDE68A',S_,2.5);poly([[50,-84],[58,-100],[44,-88]],'#FDE68A',S_,2.5);ov(46,-58,15,11,'#F9A8D4');circ(42,-58,2.5,S_);circ(52,-58,2.5,S_);occhio(36,-74,4.5);occhio(50,-74,4.5);}},
 gatto:{tipo:'terra',b:[-42,-92],d(t,w){const p=Math.sin(w*1.4)*.5;for(const [x,k] of [[-22,1],[-8,-1],[10,1],[22,-1]])zampa(x,-22,9,22,'#F97316',p*k);g.beginPath();g.moveTo(-26,-38);g.quadraticCurveTo(-54,-40,-42,-82);g.lineCap='round';g.lineWidth=13;g.strokeStyle=S_;g.stroke();g.lineWidth=8;g.strokeStyle='#F97316';g.stroke();ov(0,-34,30,19,'#F97316');for(const x of[-12,0,12])linea(x,-50,x-3,-38,'#9A3412',4);poly([[18,-68],[20,-92],[36,-74]],'#F97316',S_,3);poly([[38,-74],[52,-92],[54,-66]],'#F97316',S_,3);circ(36,-58,20,'#F97316',S_,3);occhio(30,-62,5);occhio(45,-62,5);circ(38,-52,3,'#F472B6');for(const d of[-4,4]){linea(44,-50,66,-50+d,S_,1.5);linea(30,-50,10,-50+d,S_,1.5);}}},
 cane:{tipo:'terra',b:[62,-40],d(t,w){const p=Math.sin(w*1.3)*.55;for(const [x,k] of [[-24,1],[-10,-1],[10,1],[22,-1]])zampa(x,-24,10,24,'#B45309',p*k);linea(-30,-44,-46,-66+Math.sin(t*20)*8,S_,9);linea(-30,-44,-46,-66+Math.sin(t*20)*8,'#D9A066',5);ov(-2,-36,32,19,'#D9A066');circ(32,-62,20,'#D9A066',S_,3);ov(48,-56,14,10,'#F2C79B');circ(60,-58,5,S_);ov(18,-60,8,19,'#78350F',.25);occhio(36,-68,5);poly([[40,-48],[46,-34],[52,-48]],'#F472B6',S_,2);}},
 dinosauro:{tipo:'terra',b:[52,-56],d(t,w){const p=Math.sin(w)*.45;poly([[-18,-58],[-80,-18],[-18,-24]],'#65A30D',S_,3);zampa(-10,-32,18,32,'#4D7C0F',p);zampa(14,-32,18,32,'#4D7C0F',-p);for(const [x,y] of [[-46,-36],[-30,-50],[-16,-66],[-2,-84],[8,-104]])poly([[x-8,y],[x-6,y-16],[x+8,y-6]],'#FACC15',S_,2.5);ov(-2,-50,28,32,'#65A30D',.5);rr(6,-112,60,38,14,'#65A30D',S_,3);linea(28,-86,64,-86,S_,2.5);for(let x=34;x<62;x+=9)poly([[x,-86],[x+4,-79],[x+8,-86]],'#fff',S_,1.5);occhio(26,-100,6);linea(14,-62,40,-54,S_,10);linea(14,-62,40,-54,'#65A30D',6);}}
};
const NOMI_PORTATORI=Object.keys(PORTATORI);
function disegnaPortatore(p){const P=PORTATORI[p.nome];g.save();g.translate(p.x,p.y);g.scale(p.dir*p.s,p.s);g.rotate(p.rot||0);
  P.d(luceT,p.ruote||0);if(p.secchio)secchio(P.b[0],P.b[1],0,1.5);g.restore();}
function puntoSecchio(p){const b=PORTATORI[p.nome].b;return{x:p.x+p.dir*p.s*b[0],y:p.y+p.s*b[1]};}
/* la consegna: arriva, versa la vernice sulla casella, se ne va (uscita = promessa della fine) */
async function consegna(c,nome){
  tgt=null;freccia=null;att=null;const P=PORTATORI[nome],gx=cx(c[0]),gy=OY-(c[1]-1)*CS-3,my=cy(c[1]);
  const p=V={nome,x:1420,y:gy,dir:-1,s:.95,rot:0,ruote:0,secchio:true,on:true};band={a:0,x:c[0],y:c[1]};
  tween(.4,q=>{band.a=q;});suono(nome,.85);
  const lancia=async(alto,dur)=>{const a=puntoSecchio(p);p.secchio=false;B={on:true,x:a.x,y:a.y,r:0,k:1.5};
    await tween(dur,q=>{B.x=tw(a.x,gx,q);B.y=tw(a.y,my,q)-Math.sin(q*Math.PI)*alto;B.r=q*8*p.dir;B.k=tw(1.5,3.4,q);});await schizzo(c);};
  if(P.tipo==='terra'||P.tipo==='salto'){
    const arr=gx+150,balzo=q=>P.tipo==='salto'?Math.abs(Math.sin(q*Math.PI*3))*70:Math.abs(Math.sin(q*40))*3;
    await tween(.8,q=>{p.x=tw(1420,arr,q);p.y=gy-balzo(q);p.ruote=q*22;});p.y=gy;
    suono('boing',.4);await tween(.28,q=>{p.rot=Math.sin(q*Math.PI)*(P.tipo==='salto'?-.25:.18);});p.rot=0;
    await lancia(110,.45);
    p.dir=1;const sx=p.x;uscita=tween(.9,q=>{p.x=tw(sx,1480,q);p.y=gy-balzo(q);p.ruote=q*30;});
  }else if(P.tipo==='volo'){
    const q0=Math.max(110,gy-150);p.y=q0;const x1=gx+40;
    await tween(.8,q=>{p.x=tw(1420,x1,q);p.y=q0-Math.sin(q*Math.PI)*30;p.rot=Math.sin(q*9)*.06;});
    const sx=p.x;const via=tween(.9,q=>{p.x=tw(sx,-220,q);p.y=q0-q*90;p.rot=0;});
    p.secchio=false;B={on:true,x:gx,y:q0+18,r:0,k:1.5};const y0=B.y;
    await tween(.4,q=>{B.y=tw(y0,my,q*q);B.r=q*7;B.k=tw(1.5,3.4,q);});await schizzo(c);uscita=via;
  }else{
    const hy=Math.max(120,gy-130),x0=gx+330;p.x=x0;p.y=-60;
    await tween(.85,q=>{const e=ease(q);p.x=tw(x0,gx,e);p.y=tw(-60,hy,e);});
    await tween(.2,q=>{p.rot=Math.sin(q*Math.PI*2)*.1;});p.rot=0;
    await lancia(0,.35);
    const sy=p.y;uscita=tween(.9,q=>{p.x=tw(gx,gx+380,q);p.y=tw(sy,-120,q*q);});
  }
  uscita.then(()=>{if(V===p)V=null;});
  di(FRASI.reazioni[fatte.length%2?0:2]);band=null;
  await pausa(.55);}
