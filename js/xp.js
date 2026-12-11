/* Study XP: the student's XP, levels and badges, kept only on this device.
   One shared store in localStorage ("study-xp-v1") on woeman.github.io, so other apps on the same site
   (Mise, Glowstead) can load this file and add a small share later. XP is mostly studying:
   other apps together can never hold more than GAME_SHARE of what Margin has earned.
   Nothing is sent anywhere. The check code stops casual edits to a screenshot or the saved total,
   not someone who reads this file. */
const StudyXP=(()=>{
 const KEY="study-xp-v1",SALT="margin|think-at-the-margin|xp|2026",GAME_SHARE=.1,GAME_CALL=50,FC_DAY=120;
 const AB="23456789ABCDEFGHJKMNPQRSTVWXYZ";
 /* cyrb53: a small, well-spread string hash */
 function hash(s){let a=0xdeadbeef^0x51ed,b=0x41c6ce57^0x51ed;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);return 4294967296*(2097151&b)+(a>>>0)}
 const pad=n=>String(n).padStart(2,"0");
 const dstr=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 const today=()=>dstr(new Date());
 const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dstr(d)};
 const blank=()=>({v:1,xp:0,src:{},n:{q:0,qc:0,fc:0,mock:0,tldr:0,dq:0},best:0,mast:[],badges:{},streak:{cur:0,best:0,last:""},cap:{d:"",fc:0,dq:""},tamp:false});
 const sign=o=>hash(SALT+JSON.stringify([o.xp,o.src,o.n,o.best,o.mast,o.badges,o.streak,o.cap,o.tamp].concat(o.wk?[o.wk]:[]))).toString(36);

 /* the weekly target: a little homework each week, from Monday to Sunday in Sydney.
    Progress is counted from a snapshot of the totals taken at the week's first study. Saves made before the target
    existed have no o.wk, so their signature is unchanged. */
 const WEEK=[["q","Answer questions",25],["fc","Go through flashcards",40],["tldr","Finish a TL;DR deck",1]],WEEK_XP=75;
 function sydWeek(){let y,m,d,wd;try{const p={};for(const x of new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Sydney",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short"}).formatToParts(new Date()))p[x.type]=x.value;
   y=+p.year;m=+p.month;d=+p.day;wd=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].indexOf(p.weekday.slice(0,3))}catch(e){const n=new Date();y=n.getFullYear();m=n.getMonth()+1;d=n.getDate();wd=(n.getDay()+6)%7}
  const mon=new Date(Date.UTC(y,m-1,d-wd)),iso=x=>x.toISOString().slice(0,10),next=new Date(mon);next.setUTCDate(next.getUTCDate()+7);return{key:iso(mon),next:iso(next),left:7-wd}}
 function roll(o){const w=sydWeek();if(!o.wk||o.wk.key!==w.key)o.wk={key:w.key,b:{q:o.n.q,fc:o.n.fc,tldr:o.n.tldr},done:0};return o.wk}
 function weekInfo(o){const w=sydWeek(),wk=o.wk&&o.wk.key===w.key?o.wk:{b:{q:o.n.q,fc:o.n.fc,tldr:o.n.tldr},done:0};
  const goals=WEEK.map(([id,label,need])=>({id,label,need,have:Math.min(need,Math.max(0,(o.n[id]||0)-(wk.b[id]||0)))}));
  return{key:w.key,next:w.next,left:w.left,goals,done:!!wk.done,bonus:WEEK_XP,count:o.n.wk||0}}
 function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(!o||o.v!==1)return blank();
  o=Object.assign(blank(),o);if(o.sig!==sign(o))o.tamp=true;return o}
 function put(o){o.sig=sign(o);try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}

 /* levels: level n starts at 50·n·(n−1) XP (100, 300, 600, 1000 …) */
 const start=n=>50*n*(n-1);
 const levelOf=xp=>{let n=1;while(xp>=start(n+1))n++;return n};
 const TITLES=[[1,"Newcomer"],[2,"Note-taker"],[3,"Apprentice"],[4,"Student"],[5,"Scholar"],[6,"Analyst"],[8,"Senior analyst"],[10,"Economist"],[13,"Senior economist"],[16,"Professor"],[20,"Laureate"]];
 const titleOf=n=>TITLES.filter(t=>n>=t[0]).pop()[1];

 /* milestone badges: [id, mark on the seal, name, how to earn it, test] */
 const BADGES=[
  ["q1","1","First answer","Answer your first practice question",o=>o.n.q>=1],
  ["q100","100","Hundred club","Answer 100 practice questions",o=>o.n.q>=100],
  ["q500","500","Five hundred","Answer 500 practice questions",o=>o.n.q>=500],
  ["c250","250","Sharp","Get 250 questions right",o=>o.n.qc>=250],
  ["fc100","FC","Card shark","Work through 100 flashcards",o=>o.n.fc>=100],
  ["dq7","DQ","Daily habit","Get 7 daily questions right",o=>o.n.dq>=7],
  ["tl1","TL","Calm and ready","Finish a TL;DR deck",o=>o.n.tldr>=1],
  ["mk1","EX","Exam sitter","Finish a practice exam",o=>o.n.mock>=1],
  ["mk85","85","Exam ready","Score 85% or more on a practice exam",o=>o.best>=85],
  ["m1","M","First mastery","Master a topic (10 or more answers, 80% right)",o=>o.mast.length>=1],
  ["m5","M5","Five topics","Master 5 topics",o=>o.mast.length>=5],
  ["s3","3","Three in a row","Study 3 days in a row",o=>o.streak.best>=3],
  ["s7","7","A full week","Study 7 days in a row",o=>o.streak.best>=7],
  ["s30","30","A month strong","Study 30 days in a row",o=>o.streak.best>=30],
  ["w1","W","Homework done","Meet a weekly target",o=>(o.n.wk||0)>=1],
  ["w4","W4","Four good weeks","Meet 4 weekly targets",o=>(o.n.wk||0)>=4],
  ["l5","L5","Scholar","Reach level 5",o=>levelOf(o.xp)>=5],
  ["l10","L10","Economist","Reach level 10",o=>levelOf(o.xp)>=10]];

 function info(o){const lv=levelOf(o.xp),a=start(lv),b=start(lv+1);
  const study=o.src.margin||0,games=o.xp-study;
  return{xp:o.xp,level:lv,title:titleOf(lv),from:a,to:b,frac:(o.xp-a)/(b-a),study,games,n:{...o.n},best:o.best,mast:o.mast.slice(),badges:{...o.badges},streak:{...o.streak},tamp:o.tamp}}

 /* every gain goes through here: adds XP, keeps the streak (studying only), awards badges, tells the page */
 function gain(app,amt,why,mut){const o=load(),lv0=levelOf(o.xp);
  if(app==="margin")roll(o);
  if(mut)mut(o);
  amt=Math.max(0,Math.round(amt||0));
  if(app!=="margin"){const room=Math.floor(GAME_SHARE*(o.src.margin||0))-(o.xp-(o.src.margin||0));amt=Math.max(0,Math.min(amt,GAME_CALL,room))}
  let bonus=0;
  if(app==="margin"&&amt>0){const t=today(),s=o.streak;if(s.last!==t){s.cur=s.last===yesterday()?s.cur+1:1;s.last=t;s.best=Math.max(s.best,s.cur);bonus=10*Math.min(s.cur,7)}}
  let week=0;if(app==="margin"&&!o.wk.done&&weekInfo(o).goals.every(g=>g.have>=g.need)){o.wk.done=1;o.n.wk=(o.n.wk||0)+1;week=WEEK_XP}
  const add=amt+bonus+week;o.xp+=add;o.src[app]=(o.src[app]||0)+add;
  const fresh=[];BADGES.forEach(b=>{if(!o.badges[b[0]]&&b[4](o)){o.badges[b[0]]=today();fresh.push({id:b[0],name:b[2]})}});
  put(o);const lv=levelOf(o.xp),out={app,gained:add,bonus,week,streak:o.streak.cur,why,level:lv,levelUp:lv>lv0?titleOf(lv):"",badges:fresh};
  if(add||fresh.length)try{dispatchEvent(new CustomEvent("studyxp",{detail:out}))}catch(e){}
  return out}

 /* Margin's own rules for earning XP */
 const RULES=[["Practice question right","10 XP"],["Practice question wrong","2 XP for trying"],["Daily question right","15 XP, once a day"],["Flashcard","2 XP, 3 if you knew it first time (up to 120 XP a day)"],["Finish a TL;DR deck","30 XP"],["Finish a practice exam","40 XP plus half your score, 25 more for a new best"],["Master a topic","100 XP (10 or more answers, 80% right)"],["First study of the day","10 XP for each day of your streak, up to 70"],["Meet the weekly target","75 XP: 25 questions, 40 flashcards and a TL;DR deck, Monday to Sunday"]];
 const margin={
  answer:(ok,topic)=>gain("margin",ok?10:2,ok?"Right answer":"For trying",o=>{o.n.q++;if(ok)o.n.qc++}),
  daily:ok=>{const o=load();if(o.cap.dq===today())return null;return gain("margin",ok?15:2,"Daily question",x=>{x.cap.dq=today();x.n.q++;if(ok){x.n.qc++;x.n.dq++}})},
  card:first=>{const o=load(),t=today(),used=o.cap.d===t?o.cap.fc:0,amt=Math.max(0,Math.min(first?3:2,FC_DAY-used));
   return gain("margin",amt,"Flashcard",x=>{if(x.cap.d!==t){x.cap.d=t;x.cap.fc=0}x.cap.fc+=amt;x.n.fc++})},
  tldr:()=>gain("margin",30,"TL;DR deck done",o=>{o.n.tldr++}),
  mock:p=>{const o=load(),nb=p>o.best;return gain("margin",40+Math.round(p/2)+(nb&&o.n.mock>0?25:0),"Practice exam done",x=>{x.n.mock++;x.best=Math.max(x.best,p)})},
  master:topic=>{const o=load();if(o.mast.includes(topic))return null;return gain("margin",100,"Topic mastered",x=>{x.mast.push(topic)})}};

 /* other same-site apps: StudyXP.add("mise", 20, "Opened your first restaurant") */
 const add=(app,amt,why)=>app&&app!=="margin"?gain(String(app).slice(0,20),amt,why):null;

 /* check code: name and total, hashed with the salt. Shown only while the saved total is untouched */
 const norm=s=>String(s||"").trim().toLowerCase().replace(/\s+/g," ");
 function codeFor(name,xp){let h=hash(SALT+"|code|"+norm(name)+"|"+Math.round(xp)),s="";for(let i=0;i<6;i++){s+=AB[h%30];h=Math.floor(h/30)}return s.slice(0,3)+"-"+s.slice(3)}
 const code=name=>{const o=load();return o.tamp||!norm(name)?null:codeFor(name,o.xp)};
 const verify=(name,xp,c)=>!!norm(name)&&codeFor(name,+String(xp).replace(/[^\d]/g,""))===String(c||"").toUpperCase().replace(/[^0-9A-Z]/g,"").replace(/^(...)(...)$/,"$1-$2");
 const reset=()=>{try{localStorage.removeItem(KEY)}catch(e){}};

 return{get:()=>info(load()),week:()=>weekInfo(load()),margin,add,code,verify,reset,levelOf,start,titleOf,BADGES,RULES,GAME_SHARE}})();
