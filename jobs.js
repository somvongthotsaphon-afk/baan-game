// ระบบอาชีพ: สถานที่ทำงาน ตารางเวลา NPC และงานของผู้เล่น
// สถานที่: ชื่อ,ไอคอน,สีอาคาร,สีพื้น,กะเริ่ม(คั่น /),ลูกค้า,อุปกรณ์
const PLACES={arena:['สนามรบ','⚔️','#8a2f2f','#d9a679','0','',''],hos:['โรงพยาบาล','🏥','#e8eef2','#dcebf0','7/15/23','คนไข้','🛏️'],police:['สถานีตำรวจ','🚓','#4a6fa5','#cfd6e0','6/14/22','ผู้แจ้งเหตุ','🗄️'],
fire:['สถานีดับเพลิง','🚒','#c8453a','#d9cfc8','7/19','ผู้ประสบภัย','🚒'],rest:['ร้านอาหาร','🍽️','#e59b26','#ead2b0','9/14','ลูกค้า','🍳'],
school:['โรงเรียน','🏫','#e4c04f','#e3d6b0','8','นักเรียน','📋'],office:['สำนักงาน','🏢','#8796a0','#c9d1d6','9','ลูกค้า','🖥️'],
garage:['อู่ซ่อมรถ','🔧','#6b5b52','#b9b4ac','8','ลูกค้า','🚗'],hotel:['โรงแรม','🏨','#8a63c9','#ddd0e8','6/14/22','แขก','🛎️'],
shop:['ซูเปอร์มาร์เก็ต','🛒','#4c9a5f','#d5e3cf','8/14','ลูกค้า','🧺'],studio:['สตูดิโอสื่อ','🎬','#e4577a','#d8c3d0','10','ผู้ชม','🎥'],
sport:['ศูนย์กีฬา','🏟️','#3b82c4','#b8dcb0','9','สมาชิก','🥅'],depot:['ศูนย์ช่างและขนส่ง','🚚','#b9784f','#d6c6ae','7/13','ผู้รับบริการ','📦']};
// สถานที่|อาชีพ:สีชุด:เงินต่องาน:หน้าที่ (ไอคอน+คำ คั่น ,)
const DATA=`hos|แพทย์:#ffffff:40:🩺ตรวจร่างกาย,📋ซักประวัติ,💊สั่งจ่ายยา|พยาบาล:#8fd3ea:28:🌡️วัดไข้,💉ฉีดยา,🩹ทำแผล|ทันตแพทย์:#b7e4d8:38:🪥ขูดหินปูน,🦷อุดฟัน,🔍ตรวจช่องปาก|เภสัชกร:#d9f0c8:30:💊จัดยา,🔎ตรวจใบสั่งยา,🗣️อธิบายวิธีใช้ยา|สัตวแพทย์:#9fc7a0:34:🐶ตรวจสัตว์,💉ฉีดวัคซีน,✂️ตัดเล็บสัตว์
police|ตำรวจ:#2f4a7a:28:📻รับแจ้งเหตุ,🔦ตรวจตรา,📝ลงบันทึกประจำวัน|นักสืบ:#6b5540:34:🔍หาหลักฐาน,🗂️วิเคราะห์แฟ้มคดี,🗣️สอบปากคำ
fire|นักดับเพลิง:#c8453a:30:🧯ซ้อมดับไฟ,🪜ตรวจบันได,🚿ม้วนสายฉีดน้ำ
rest|เชฟ:#ffffff:32:🔪หั่นวัตถุดิบ,🍳ปรุงอาหาร,🍽️จัดจานส่งเสิร์ฟ|พ่อครัว:#f4e6d3:26:🥕ล้างผัก,🥩หมักเนื้อ,🍲ต้มน้ำซุป|พนักงานเสิร์ฟ:#333333:18:📝รับออร์เดอร์,🍽️เสิร์ฟอาหาร,🧽เช็ดโต๊ะ|บาริสต้า:#4c7a5a:20:☕ชงกาแฟ,🥛ตีฟองนม,🧾คิดเงิน
school|ครู:#b9784f:26:📚เตรียมการสอน,🧑‍🏫สอนหน้าห้อง,✏️ตรวจการบ้าน|ผู้อำนวยการโรงเรียน:#3c4a57:45:🏫เดินตรวจห้องเรียน,📑อนุมัติเอกสาร,🎤ประชุมครู|บรรณารักษ์:#8a63c9:22:📚จัดหนังสือ,🔖ให้ยืมหนังสือ,🔎ช่วยค้นข้อมูล
office|พนักงานบริษัท:#6d8fd6:22:⌨️พิมพ์รายงาน,📧ตอบอีเมล,📞รับโทรศัพท์|ผู้จัดการ:#3b4a63:36:📊ประชุมทีม,✅มอบหมายงาน,📝ประเมินผลงาน|ผู้บริหาร:#222831:55:📈วางกลยุทธ์,✍️เซ็นสัญญา,🤝พบนักลงทุน|นักบัญชี:#7a8a99:30:🧮คำนวณบัญชี,🧾ตรวจใบเสร็จ,📉ปิดงบ|นักธุรกิจ:#4a3b63:40:🤝เจรจาการค้า,💼เสนอโครงการ,📞ติดต่อคู่ค้า
garage|ช่างซ่อมรถ:#41658a:28:🔍ตรวจสภาพรถ,🔧ซ่อมเครื่องยนต์,🛞เปลี่ยนอะไหล่
hotel|พนักงานต้อนรับโรงแรม:#8a2f4a:20:🛎️ต้อนรับแขก,🔑เช็กอิน,📞รับจองห้อง|แม่บ้านโรงแรม:#f2c1ce:18:🛏️ปูเตียง,🧹ดูดฝุ่น,🧺เปลี่ยนผ้าเช็ดตัว
shop|พนักงานขาย:#4c9a5f:18:📦เติมสินค้า,🧾คิดเงิน,🗣️แนะนำสินค้า|เจ้าของร้านค้า:#c99a6b:35:📋เช็กสต็อก,💰นับรายได้,🚚สั่งของ|เจ้าหน้าที่รักษาความปลอดภัย:#33415c:20:👀เฝ้าระวัง,🔦เดินตรวจ,📹ดูกล้องวงจรปิด
studio|นักร้อง:#e4577a:32:🎤ร้องเพลง,🎼ซ้อมเสียง,🎧อัดเพลง|นักแสดง:#d9a0a8:32:📜ท่องบท,🎭เข้าฉาก,💄แต่งหน้า|นักเต้น:#ff8fb1:28:💃ซ้อมเต้น,🎶คิดท่า,🧘ยืดเส้น|ยูทูบเบอร์:#e8743b:26:📹ถ่ายคลิป,✂️ตัดต่อ,📤อัปโหลด|นักข่าว:#5d8a86:26:📰เขียนข่าว,🎙️สัมภาษณ์,📺รายงานสด|ช่างภาพ:#555555:26:📷ถ่ายภาพ,💡จัดไฟ,🖼️แต่งภาพ
sport|นักกีฬา:#ffd36b:30:🏃วิ่งวอร์ม,⚽ซ้อมยิง,🏋️ยกน้ำหนัก|เทรนเนอร์:#2f9fd0:26:🏋️สอนท่าออกกำลัง,⏱️จับเวลา,📋จัดโปรแกรมฝึก|โค้ชกีฬา:#e55039:32:📣สั่งซ้อม,🗒️วางแผนเกม,👏ให้กำลังใจ
depot|ช่างไฟฟ้า:#e5b82e:28:⚡ตรวจวงจร,🔌เดินสายไฟ,💡เปลี่ยนหลอดไฟ|ช่างประปา:#3b82c4:26:🚰ซ่อมก๊อก,🔧ต่อท่อ,🪠แก้ท่อตัน|คนงานก่อสร้าง:#e59b26:24:🧱ก่ออิฐ,🔨ตอกตะปู,📏วัดระยะ|คนสวน:#6aa84f:18:🌱ปลูกต้นไม้,✂️ตัดแต่งกิ่ง,💧รดน้ำ|พนักงานทำความสะอาด:#8fb8b4:16:🧹กวาดพื้น,🧽ถูพื้น,🗑️เก็บขยะ|คนขับแท็กซี่:#f2c230:22:🚕รับผู้โดยสาร,🗺️วางเส้นทาง,🧽เช็ดรถ|คนขับรถบัส:#2e7d46:24:🚌ตรวจรถ,🎫ตรวจตั๋ว,🛑จอดรับส่ง|พนักงานส่งสินค้า:#b5603c:20:📦แพ็กพัสดุ,🛵ขนของขึ้นรถ,✍️ให้เซ็นรับ`;
const JOBS=[];for(const line of DATA.split('\n')){const[pl,...js]=line.split('|');for(const j of js){const[n,col,pay,d]=j.split(':');JOBS.push({n,pl,col,pay:+pay,duty:d.split(',')})}}
JOBS.forEach(j=>{const same=JOBS.filter(x=>x.pl===j.pl),sh=PLACES[j.pl][4].split('/').map(Number);j.i=same.indexOf(j);j.start=sh[j.i<2?0:(j.i-1)%sh.length]});
const LADDER={'แพทย์':['แพทย์ฝึกหัด','แพทย์ประจำบ้าน','แพทย์ทั่วไป','แพทย์อาวุโส','หัวหน้าแพทย์'],'เชฟ':['ผู้ช่วยครัว','พ่อครัว','เชฟ','หัวหน้าเชฟ','เชฟผู้บริหาร']};
const title=(j,l)=>(LADDER[j.n]||[j.n+'ฝึกหัด',j.n,j.n+'ชำนาญการ',j.n+'อาวุโส','หัวหน้า'+j.n])[l];
const NEED=[0,5,12,22,35],level=x=>NEED.filter(v=>x>=v).length-1;
// ---- ตารางชีวิตของ NPC (คำนวณจากนาฬิกาเกม ทุกคนจึงเห็นตรงกัน) ----
function state(j){const t=(hour()-j.start+24)%24; // ชั่วโมงนับจากเข้างาน (กะ 8 ชม.)
 if(t<8)return Math.floor(t)===3+j.i%2?'lunch':'work';
 if(t>=23)return'go';if(t<9)return'back';return t<13?'free':'sleep'}
const WORKPLACE=HERE.startsWith('work-')?HERE.slice(5):null,pk=Object.keys(PLACES).filter(k=>k!=='arena');
const spot=n=>{const col=[0,3,6,16,19,22][n%6],row=n<6?6:9;return{pl:pk[n],col,row,x:(col+1)*40,y:(row+1)*40,door:(row+2)*W+col,code:'work-'+pk[n],name:PLACES[pk[n]][0]}};
const spots=pk.map((_,n)=>spot(n));
let job=null;try{job=JSON.parse(localStorage.getItem('baanJob'))}catch(e){}
if(job&&!JOBS.some(j=>j.n===job.n))job=null;
const myJob=()=>job&&JOBS.find(j=>j.n===job.n);
const keepJob=()=>{try{localStorage.setItem('baanJob',JSON.stringify(job))}catch(e){}};
let task=null,taskEnd=0;
const POSE=['job','hunger','clean','fun'];
function emoji(e,x,y,size=24){g.font=size+'px sans-serif';g.textAlign='center';g.fillStyle='#000';g.fillText(e,x,y)}
const dutyNow=j=>j.duty[(Math.floor(performance.now()/8000)+j.i)%3];
function worker(t,j,x,y,doing){t.push({d:x+y,f(){const[X,Y]=P(x,y),p={x:X,y:Y-17,col:j.col,g:j.i%2?'m':'f',name:j.n,say:'',a:doing?POSE[j.duty.indexOf(doing)]:''};person(p,false);
 if(doing){const icon=Array.from(doing.split(/(?=[\u0E00-\u0E7F])/)[0]).join('');emoji(icon,X+24,Y-20+Math.sin(performance.now()/150)*4);label(doing.slice(icon.length),X,Y+44)}}})}
// ---- ในสถานที่ทำงาน ----
const station=i=>({x:140+(i%3)*320,y:130+Math.floor(i/3)*260});
function workThings(t){const pl=PLACES[WORKPLACE],list=JOBS.filter(j=>j.pl===WORKPLACE);
 for(const j of list){const s=station(j.i);t.push({d:s.x+s.y+30,f(){box(s.x+55,s.y-5,50,34,18,'#c9b8a4');const[X,Y]=P(s.x+55,s.y-5,30);emoji(pl[6],X,Y,28)}})}
 const q=mid(EXIT);t.push({d:q.x+q.y-40,f(){const[X,Y]=P(q.x,q.y);box(q.x,q.y,38,38,2,'#b5603c');label('🚪 ออกไปเมือง',X,Y+28)}})}
if(WORKPLACE){floors['.']=PLACES[WORKPLACE][3];for(const b of $('friends').querySelectorAll('b'))b.textContent=PLACES[WORKPLACE][0];zoom=1.2}
// ---- ในเมือง: อาคาร คนเดินไปทำงาน คนพักผ่อน ----
const oldTown=townThings,oldLot=lotAt;
townThings=t=>{oldTown(t);
 for(const s of spots){const pl=PLACES[s.pl];t.push({d:s.x+s.y,f(){box(s.x,s.y,76,76,44,pl[2]);box(s.x,s.y,84,84,7,'#f4f4f4',44);box(s.x,s.y+39,18,2,26,'#4a3b32');const[X,Y]=P(s.x,s.y,62);emoji(pl[1],X,Y,28);label(s.name,X,Y+18)}})}};
lotAt=e=>{if(!TOWN)return;const[X,Y]=mouse(e),s=spots.find(s=>{const q=P(s.x,s.y,30);return Math.abs(q[0]-X)<42&&Math.abs(q[1]-Y)<40});return s||oldLot(e)};
if(TOWN){trees.length=0;const a=[...house];for(let y=6;y<11;y++)for(let x=0;x<W;x++)if(x<8||x>=16)a[y*W+x]='.';for(const s of spots)for(const i of[0,1])for(const j of[0,1])a[(s.row+j)*W+s.col+i]='#';house=a.join('');
 const s=spots.find(s=>s.code===(typeof from==='string'?from:''));if(s)Object.assign(me,mid(s.door))}
// ---- แท็บอาชีพของผู้เล่น ----
const panel=el('div','row'),info=el('div','wide'),btns=el('div','row wide'),list=el('div','grid');
panels.job=panel;tabBtn.job=el('button','','<i>💼</i>อาชีพ');tabBtn.job.onclick=()=>{show('job');render()};tabs.append(tabBtn.job);panel.append(info,btns,list);panel.hidden=true;$('status').before(panel);
const act=(t,f)=>{const b=el('button');b.textContent=t;b.onclick=f;btns.append(b)};
const msg=t=>$('status').textContent=t;
function interview(j){ask('สัมภาษณ์งาน'+j.n+': ถ้าเจองานที่ยังทำไม่เป็น คุณจะทำอย่างไร',[['ถามผู้รู้แล้วฝึกทำ',()=>{job={n:j.n,done:0};keepJob();msg('ยินดีด้วย ได้งานเป็น '+title(j,0));render()}],['ทำเดา ๆ ไปก่อน',()=>msg('ยังไม่ผ่านสัมภาษณ์ ลองสมัครใหม่ได้')]]);$('ask').scrollIntoView({block:'center'})}
function work(){const j=myJob();if(task)return;
 if(WORKPLACE!==j.pl)return msg('ต้องไปที่'+PLACES[j.pl][0]+'ก่อน');
 if((hour()-j.start+24)%24>=8)return msg('ยังไม่ถึงกะของคุณ ('+j.start+':00 ทำ 8 ชั่วโมง)');
 if(needs.energy[1]<15||needs.hunger[1]<10)return msg('หิวหรือเหนื่อยเกินไป กลับบ้านพักก่อน');
 task=j.duty[job.done%3];taskEnd=performance.now()+6000;path=[];msg('กำลัง'+task+'…')}
function render(){const j=myJob();btns.textContent='';list.textContent='';
 if(j){const l=level(job.done);info.textContent=`${title(j,l)} (ระดับ ${l+1}) · ${PLACES[j.pl][0]} · กะ ${j.start}:00–${(j.start+8)%24}:00 · ได้งานละ ${Math.round(j.pay*(1+l*.35))}฿ · ผลงาน ${job.done}${l<4?'/'+NEED[l+1]:''}`;
  if(WORKPLACE!==j.pl)act('🚶 ไปที่ทำงาน',()=>{location.href='?room=work-'+j.pl});else act('🛠️ ทำงาน',work);
  act('ลาออก',()=>ask('ลาออกจาก'+j.n+'?',[['ลาออก',()=>{job=null;keepJob();render()}],['ยกเลิก']]))}
 else{info.textContent='ตำแหน่งว่าง: แตะอาชีพเพื่อสมัคร';for(const x of JOBS){const b=el('button','card',`<i>${PLACES[x.pl][1]}</i>${x.n}<br><b>${x.pay}฿</b>`);b.onclick=()=>interview(x);list.append(b)}}}
setInterval(()=>{const j=myJob();me.col=j&&WORKPLACE===j.pl?j.col:'';
 if(task){if(!j||path.length){task=null;msg('หยุดงานกลางคัน')}else if(performance.now()>=taskEnd){const before=level(job.done);job.done++;const l=level(job.done),pay=Math.round(j.pay*(1+l*.35));money+=pay;keepJob();
   needs.energy[1]=Math.max(0,needs.energy[1]-8);needs.hunger[1]=Math.max(0,needs.hunger[1]-5);task=null;msg(l>before?'🎉 เลื่อนตำแหน่งเป็น '+title(j,l):'ทำงานเสร็จ ได้ '+pay+'฿');render()}}},200);
const oldPerson=person;person=(p,mine)=>{if(mine&&task){const keep=p.a;p.a=POSE[job.done%3];oldPerson(p,mine);p.a=keep}else oldPerson(p,mine)};
render();
// ---- ปุ่มเดิน (กดค้าง) ----
const pad=el('div','wide');pad.style.cssText='display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none';
let dir=null,prev=0;
function step(now){if(!dir)return;const dt=Math.min((now-prev)/1000,.05);prev=now;
 const from=cell(me.x,me.y),solidAt=(x,y)=>{if(x<0||y<0||x>=W*40||y>=H*40)return true;const c=cell(x,y);return c!==from&&(house[c]==='#'||!!block(c))};
 const x=me.x+dir[0]*150*dt,y=me.y+dir[1]*150*dt;if(!solidAt(x,me.y))me.x=x;if(!solidAt(me.x,y))me.y=y;
 const c=cell(me.x,me.y);if(c!==from){ // ก้าวเข้าประตู
  if(!TOWN&&c===EXIT){dir=null;return visit('plaza-main')}
  if(TOWN){const l=[...spots,...lots()].find(l=>l.door===c);if(l){dir=null;return visit(l.code)}}}
 requestAnimationFrame(step)}
for(const[t,d,col,row,label_]of[['⬆️',[-1,-1],2,1,'ขึ้น'],['⬅️',[-1,1],1,2,'ซ้าย'],['➡️',[1,-1],3,2,'ขวา'],['⬇️',[1,1],2,2,'ลง']]){
 const b=el('button','',t);b.setAttribute('aria-label','เดิน'+label_);b.style.cssText=`grid-column:${col};grid-row:${row};font-size:26px;height:56px;touch-action:none`;
 b.onpointerdown=e=>{e.preventDefault();setTool('walk');path=[];use=null;busy=0;dest=null;const moving=dir;dir=d.map(v=>v*.707);if(!moving){prev=performance.now();requestAnimationFrame(step)}};
 b.onpointerup=b.onpointerleave=b.onpointercancel=()=>dir=null;b.oncontextmenu=e=>e.preventDefault();pad.append(b)}
// มือถือ: จอเกมทรงสูง ตัวหนังสือและตัวละครจึงใหญ่ขึ้น
const phone=matchMedia('(max-width:600px)');
const fit=()=>{const c=$('cv'),h=phone.matches?Math.round(420*Math.max(1,Math.min(1.55,innerHeight*.68/(innerWidth-16)))):560,w=phone.matches?420:640;if(c.width!==w||c.height!==h){c.width=w;c.height=h}};
fit();window.addEventListener('resize',fit);if(phone.matches)zoom=1.2;
const wrap=el('div');wrap.style.position='relative';$('cv').before(wrap);wrap.append($('cv'),pad);
pad.style.position='absolute';pad.style.right='10px';pad.style.bottom='14px';pad.style.width='auto';pad.style.gridTemplateColumns='repeat(3,52px)';pad.style.opacity='.85';
for(const b of pad.children){b.style.height='50px';b.style.padding='0'}window.addEventListener('blur',()=>dir=null);
// ---- สัตว์เลี้ยง: หมาและแมว ----
const petPos=new Map();let loveAt=-1e9;if(me.ph===undefined)me.ph=80;
function drawPet(type,x,y,moving){const dog=type==='dog',c=dog?'#c98b4e':'#8d939c',d=dog?'#8a5a32':'#5f6670',k=moving?Math.sin(performance.now()/70)*3:0;
 O(x,y+2,17,6,'#0003');for(const[i,sg]of[[-11,1],[-5,-1],[4,-1],[10,1]])R(x+i,y-7+Math.max(k*sg,0),5,9,d,2);
 O(x,y-11,16,10,c);
 g.strokeStyle=c;g.lineWidth=dog?5:4;g.lineCap='round';g.beginPath();g.moveTo(x-14,y-13);g.quadraticCurveTo(x-24,y-18,x-(dog?22:17)+Math.sin(performance.now()/(dog?90:400))*4,y-28);g.stroke();g.lineWidth=1;g.lineCap='butt';
 if(!dog)for(const i of[3,17])poly([[x+i,y-27],[x+i+2,y-40],[x+i+9,y-30]],c);
 O(x+12,y-22,11,10,c);if(dog){O(x+2,y-21,4,9,d);O(x+22,y-21,4,9,d);O(x+13,y-18,6,4,'#f3dcc0')}
 O(x+8,y-24,1.8,2.4,'#222');O(x+17,y-24,1.8,2.4,'#222');O(x+13,y-19,2,1.6,dog?'#222':'#e4577a')}
function petOf(p,mine){const type=mine?me.pt:p.pt;if(type!=='dog'&&type!=='cat')return;const id=mine?SID:p.sid,wx=mine?me.x:p.x,wy=mine?me.y:p.y;
 let q=petPos.get(id);const tx=wx-40,ty=wy+30;if(!q||Math.hypot(q.x-tx,q.y-ty)>300){q={x:tx,y:ty};petPos.set(id,q)}
 const gap=Math.hypot(tx-q.x,ty-q.y);q.x+=(tx-q.x)*.06;q.y+=(ty-q.y)*.06;
 const[ax,ay]=P(wx,wy),[bx,by]=P(q.x,q.y),x=p.x+bx-ax,y=p.y+17+by-ay;drawPet(type,x,y,gap>8);
 const name=String((mine?me.pn:p.pn)||'').slice(0,12);if(name)label(name,x,y+18);
 if(mine&&performance.now()-loveAt<1500)emoji('❤️',x,y-44-(performance.now()-loveAt)/60,20);else if(mine&&me.ph<25)emoji('🍖',x,y-44,20)}
{const base=person;person=(p,mine)=>{base(p,mine);petOf(p,mine)}}
const petBox=el('div','row');panels.pet=petBox;petBox.hidden=true;$('status').before(petBox);
tabBtn.pet=el('button','','<i>🐾</i>สัตว์เลี้ยง');tabs.append(tabBtn.pet);
const petInfo=el('b','wide'),petName=el('input','wide'),petBtns=el('div','row wide');petName.maxLength=12;petName.placeholder='ตั้งชื่อสัตว์เลี้ยง';petName.value=me.pn||'';petBox.append(petInfo,petName,petBtns);
petName.oninput=()=>{me.pn=petName.value;sync()};
const petAct=(t,f)=>{const b=el('button');b.textContent=t;b.onclick=()=>{f();petShow();sync()};petBtns.append(b);return b};
function petShow(){petBtns.textContent='';petName.hidden=!me.pt;petInfo.textContent=me.pt?(me.pt==='dog'?'🐶 หมา':'🐱 แมว')+' · ความอิ่ม '+Math.round(me.ph)+'%':'เลือกสัตว์เลี้ยง (ฟรี)';
 if(me.pt!=='dog')petAct('🐶 เลี้ยงหมา',()=>me.pt='dog');if(me.pt!=='cat')petAct('🐱 เลี้ยงแมว',()=>me.pt='cat');
 if(me.pt){petAct('🍖 ให้อาหาร 10฿',()=>{if(money<10){$('status').textContent='เงินไม่พอ ไปทำงานก่อน';return}money-=10;me.ph=Math.min(100,me.ph+40);loveAt=performance.now()});
  petAct('✋ ลูบ / เล่นด้วย',()=>{loveAt=performance.now();needs.fun[1]=Math.min(100,needs.fun[1]+8)});petAct('ฝากเลี้ยงก่อน',()=>me.pt='')}}
tabBtn.pet.onclick=()=>{show('pet');petShow()};petShow();
setInterval(()=>{if(me.pt)me.ph=Math.max(0,me.ph-.3)},1000);
// ---- โหมดมือถือ: เต็มจอ ลากเพื่อเดิน ปุ่มไอคอนด้านขวา ----
if(matchMedia('(pointer:coarse)').matches){
const css=el('style');css.textContent=`body{overflow:hidden}main>h1,main>.row:first-child{display:none}
#game{position:fixed!important;inset:0;z-index:2}#game canvas{width:100%;height:100%;border:0;border-radius:0;box-shadow:none;touch-action:none!important}
.hud{position:fixed;z-index:3}#top{top:calc(6px + env(safe-area-inset-top,0px));left:8px;max-width:calc(100% - 140px);display:flex;flex-direction:column;gap:4px;pointer-events:none}
#top>*{pointer-events:auto;align-self:flex-start;margin:0;background:var(--card);border-radius:10px;padding:2px 8px;font-size:12px;opacity:.92}#top #needs{display:flex;gap:4px}#needs .need{width:58px;flex:none;padding:0;min-width:0}
#side{right:8px;top:50%;transform:translateY(-50%);display:grid;grid-template-columns:56px 56px;gap:6px}#side button{height:56px;padding:0;font-size:26px;opacity:.9}
#sheet{left:0;right:136px;bottom:0;max-height:52%;overflow:auto;background:var(--bg);border-radius:14px 14px 0 0;padding:8px;display:flex;flex-direction:column;gap:6px}
@media(orientation:portrait){#side{grid-template-columns:52px;gap:5px}#side button{height:48px}#sheet{right:68px}}
#stick{position:fixed;z-index:4;width:110px;height:110px;margin:-55px;border-radius:50%;border:3px solid #fff;background:#0003;pointer-events:none}#stick i{position:absolute;left:31px;top:31px;width:42px;height:42px;border-radius:50%;background:#fffd}`;
css.textContent+=`#chips{flex-wrap:nowrap;overflow-x:auto}#chips button{flex:none}@media(max-height:500px){#sheet{max-height:72%}#sheet button{padding:4px 8px}#sheet .card img{width:50px;height:56px}#sheet .grid{max-height:none;overflow:visible}}`;chips.id='chips';document.head.append(css);
const cv=$('cv');wrap.id='game';pad.hidden=true;pad.style.display='none';
window.removeEventListener('resize',fit);const full=()=>{cv.width=innerWidth;cv.height=innerHeight};full();window.addEventListener('resize',full);zoom=1.1;
const hud=id=>{const d=el('div','hud');d.id=id;document.body.append(d);return d},top=hud('top'),side=hud('side'),sheet=hud('sheet');sheet.hidden=true;
top.append($('money'),$('net'),$('needs'),$('status'),$('ask'));
const chat=el('div','row wide');const msgRow=$('msg').parentNode;msgRow.classList.add('wide');chat.append($('log'),msgRow);
const close=el('button','wide','✖ ปิด');sheet.append(close,...Object.values(panels),chat);
let open='';const toggle=id=>{open=open===id?'':id;sheet.hidden=!open;if(!open){setTool('walk');return}
 if(id!=='chat')tabBtn[id].click();else setTool('walk');for(const k in panels)panels[k].hidden=k!==id;chat.hidden=id!=='chat'};
close.onclick=()=>toggle(open);
for(const[id,icon,name]of[['chat','💬','แชท'],['play','🎮','กิจกรรม'],['pal','👫','เพื่อน'],['me','🙂','ตัวฉัน'],['job','💼','อาชีพ'],['shop','🛒','ร้านค้า'],['pet','🐾','สัตว์เลี้ยง'],['build','🔨','สร้างบ้าน'],['map','🗺️','แผนที่']]){
 const b=el('button','',icon);b.setAttribute('aria-label',name);b.onclick=()=>id==='map'?zoom=zoom?0:1.1:toggle(id);if(!(tabBtn[id]&&tabBtn[id].hidden))side.append(b)}
// จอยสติ๊ก: ลากนิ้วตรงไหนก็ได้บนจอ
const stick=el('div','','<i></i>');stick.id='stick';stick.hidden=true;document.body.append(stick);let start=null,dragged=false;
cv.addEventListener('pointerdown',e=>{if(tool!=='walk'||start)return;start={x:e.clientX,y:e.clientY,id:e.pointerId};dragged=false;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!start||e.pointerId!==start.id)return;const sx=e.clientX-start.x,sy=e.clientY-start.y,d=Math.hypot(sx,sy);if(!dragged&&d<12)return;
 if(!dragged){dragged=true;path=[];use=null;busy=0;dest=null;stick.style.left=start.x+'px';stick.style.top=start.y+'px';stick.hidden=false}
 const k=Math.min(d,45)/(d||1);stick.firstChild.style.transform=`translate(${sx*k}px,${sy*k}px)`;
 const u=sx,v=sy*2,x=(u+v)/2,y=(v-u)/2,n=Math.hypot(x,y)||1,m=Math.min(d/45,1),moving=dir;dir=[x/n*m,y/n*m];if(!moving){prev=performance.now();requestAnimationFrame(step)}});
const end=e=>{if(!start||e.pointerId!==start.id)return;start=null;dir=null;stick.hidden=true};
cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
const tap=cv.onclick;cv.onclick=e=>{if(dragged){dragged=false;return}tap(e)};
$('status').textContent='ลากนิ้วบนจอเพื่อเดิน แตะของเพื่อใช้';
}

// ---- WASD / ลูกศร (ใช้ตำแหน่งปุ่ม จึงใช้ได้แม้แป้นภาษาไทย) ----
const KEYS={KeyW:[-1,-1],ArrowUp:[-1,-1],KeyS:[1,1],ArrowDown:[1,1],KeyA:[-1,1],ArrowLeft:[-1,1],KeyD:[1,-1],ArrowRight:[1,-1]},held=new Set();
const typing=()=>/INPUT|SELECT|TEXTAREA/.test(document.activeElement&&document.activeElement.tagName);
function steer(){let x=0,y=0;for(const k of held){x+=KEYS[k][0];y+=KEYS[k][1]}const n=Math.hypot(x,y),moving=dir;dir=n?[x/n,y/n]:null;
 if(dir&&!moving){setTool('walk');path=[];use=null;busy=0;dest=null;prev=performance.now();requestAnimationFrame(step)}}
addEventListener('keydown',e=>{if(typing()||e.ctrlKey||e.metaKey)return;if(KEYS[e.code]){e.preventDefault();held.add(e.code);steer()}
 else if(ARENA&&(e.code==='Space'||e.code==='KeyF')){e.preventDefault();if(!e.repeat)slap()}});
addEventListener('keyup',e=>{if(held.delete(e.code))steer()});addEventListener('blur',()=>{held.clear();dir=null});
// ---- สนามรบ: ตบได้เฉพาะในนี้ ----
const ARENA=HERE==='work-arena';let fight=null,lastSlap=0,hurtAt=0;const hits={};me.hp=100;
const goArena=el('button','','⚔️ ไปสนามรบ');goArena.onclick=()=>visit('work-arena');if(!ARENA)panels.pal.append(goArena);
function onSlap(m){if(!m||typeof m.to!=='string')return;hits[m.to]=performance.now();
 if(m.to!==SID||me.hp<=0||performance.now()-hurtAt<600)return;
 const a=others.find(o=>o.sid===m.from);if(!a||Math.hypot(a.x-me.x,a.y-me.y)>130)return; // คนตบต้องอยู่ใกล้จริง
 hurtAt=performance.now();me.hp-=20;path=[];
 const dx=me.x-a.x,dy=me.y-a.y,n=Math.hypot(dx,dy)||1;me.x=Math.max(20,Math.min(W*40-20,me.x+dx/n*40));me.y=Math.max(20,Math.min(H*40-20,me.y+dy/n*40));
 if(me.hp<=0){me.hp=0;$('status').textContent='โดนตบจนมึน! พัก 3 วินาที';dir=null;held.clear();setTimeout(()=>{me.hp=100;Object.assign(me,{x:500,y:360});sync()},3000)}sync()}
function slap(){const now=performance.now();if(!ARENA||me.hp<=0||now-lastSlap<700)return;lastSlap=now;
 const near=others.filter(o=>o.sid&&Math.hypot(o.x-me.x,o.y-me.y)<90).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y))[0];
 if(!near){$('status').textContent='เดินเข้าไปใกล้คู่ต่อสู้ก่อน';return}
 const m={to:near.sid,from:SID};onSlap(m);if(fight)fight.send({type:'broadcast',event:'slap',payload:m})}
if(ARENA){Object.assign(me,{x:380+Math.random()*240,y:280+Math.random()*160});
 if(window.SB){fight=SB.channel('arena-fight');fight.on('broadcast',{event:'slap'},({payload})=>onSlap(payload));fight.subscribe()}
 const b=el('button','','✋ ตบ');b.id='slap';b.style.cssText='position:absolute;left:14px;bottom:18px;width:84px;height:84px;border-radius:50%;font-size:20px;background:var(--go);color:#fff;touch-action:none';
 b.onpointerdown=e=>{e.preventDefault();slap()};wrap.append(b);
 const base=person;person=(p,mine)=>{base(p,mine);const hp=Math.max(0,Math.min(100,p.hp??100));
  R(p.x-22,p.y-55,44,7,'#0007');if(hp)R(p.x-21,p.y-54,42*hp/100,5,hp>40?'#4cd964':'#ff5a4e');
  if(performance.now()-(hits[mine?SID:p.sid]||-1e9)<500){emoji('💥',p.x+18,p.y-22,30);label('เพี๊ยะ!',p.x,p.y-66)}};
 $('status').textContent='สนามรบ: เดินเข้าใกล้แล้วกด ✋ ตบ (คอม: Space หรือ F)'}
// ---- มือถือ: แนวนอน และปุ่มสนามรบ ----
if(matchMedia('(pointer:coarse)').matches){
 const x=el('button','',ARENA?'🏙️':'⚔️');x.setAttribute('aria-label',ARENA?'ออกไปเมือง':'สนามรบ');x.onclick=()=>visit(ARENA?'plaza-main':'work-arena');$('side').append(x);
 const st=el('style');st.textContent='#rotate{position:fixed;inset:0;z-index:9;display:none;flex-direction:column;gap:14px;align-items:center;justify-content:center;background:var(--bg);text-align:center;padding:24px;font-size:20px}@media(orientation:portrait){#rotate:not([hidden]){display:flex}}';
 const r=el('div','','<div style="font-size:64px">📱↪️</div><b>หมุนมือถือเป็นแนวนอน</b>');r.id='rotate';
 const full=el('button','','เต็มจอแนวนอน');full.onclick=async()=>{try{await document.documentElement.requestFullscreen();await screen.orientation.lock('landscape')}catch(e){full.textContent='เครื่องนี้ล็อกให้ไม่ได้ กรุณาหมุนเอง'}};
 const skip=el('button','','เล่นแนวตั้งไปก่อน');skip.onclick=()=>r.hidden=true;r.append(full,skip);document.head.append(st);document.body.append(r)}
