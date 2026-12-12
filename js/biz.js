/* Green Lawn & Garden: an idle sole-trader business inside Margin (#biz).
   You mow and landscape a round of properties around Sydney. While the page is open a working day passes every minute,
   and up to a week catches up when you come back. Every money event is booked properly, so the Books page is a real
   income statement, cash summary and balance sheet. New events unlock short accounting and economics lessons, each with
   one quick question that earns study XP like any practice question.
   Prices, wages and costs are made-up game examples. Saved on this device only, under margin-biz-v1.
   The engine is written so other small businesses (see docs/sole-trader.md) can reuse it later. */
const Biz=(()=>{
 const KEY="margin-biz-v1",DAY_MS=60000,CATCH=7,CAPITAL=2000,WAGE=32,WEEK_H=37.5,RATES=[45,65,90],WINS=[.9,.65,.35],MOWX=[.8,1,1.25];
 const FIXED=[["Public liability insurance",95],["Ute rego and insurance",110],["Phone and accounting app",75]];
 const GEAR={
  push:{n:"Push mower",c:350,life:24,d:"Your first mower. Slow on big lawns."},
  self:{n:"Self-propelled mower",c:650,life:36,d:"Mows about 60% faster than the push mower."},
  blower:{n:"Leaf blower",c:220,life:24,d:"Tidy-ups after each mow take half the time."},
  hedge:{n:"Hedge trimmer",c:280,life:24,d:"Lets you take hedge jobs."},
  trailer:{n:"Trailer",c:1200,life:120,d:"Carries turf, mulch and pavers. Lets you take bigger jobs."},
  ride:{n:"Ride-on mower",c:4500,life:60,d:"Big lawns in about a third of the time. Needs the trailer.",need:"trailer"}};
 const SHOP=["self","blower","hedge","trailer","ride"];
 const EXP=[["fuel","Fuel"],["mat","Materials and tip fees"],["wages","Wages"],["fixed","Insurance, rego, phone"],["dep","Depreciation"],["bad","Bad debts"],["int","Overdraft interest"]];
 /* Sydney is in the southern hemisphere: summer is December to February */
 const season=m=>m==11||m<2?"Summer":m<5?"Autumn":m<8?"Winter":"Spring";
 const GROW={Summer:1.25,Autumn:.95,Winter:.7,Spring:1.15},DEMAND={Summer:1.15,Autumn:1,Winter:.6,Spring:1.4},GAP={Summer:1,Autumn:1,Winter:2,Spring:1};
 const WHO=["Mrs Nguyen","Mr Patel","the Sharmas","Ms Chen","Dave","Fatima","the O'Briens","Mr Rossi","Aunty May","Kim","the Lees","Mr Haddad","Ms Kowalski","Raj","Sione","the Papadopoulos family","Mrs Okafor","Tom and Jess","Mr Tanaka","Leila"];
 const STREETS=["Banksia St","Wattle Ave","Waratah Rd","Jacaranda Cres","Grevillea Pl","Bottlebrush Way","Kurrajong St","Lilly Pilly Ct","Melaleuca Dr","Boronia St","Casuarina Rd","Tea Tree Lane"];
 /* landscaping jobs: [title, gear needed, hours low-high, materials low-high, season weight] */
 const LAND=[
  ["Trim the hedges","hedge",2,4,25,25,{}],
  ["Leaf clean-up","",2,4,30,30,{Autumn:3}],
  ["Mulch the garden beds","trailer",3,6,120,300,{Spring:2,Autumn:1.5}],
  ["Lay new turf","trailer",4,8,300,900,{Spring:3,Summer:1.5}],
  ["Plant a native garden bed","",4,7,200,500,{Autumn:2,Spring:2}],
  ["Lay a paver path","trailer",8,14,400,900,{Winter:3}],
  ["Prune and tidy the garden","",2,3,0,0,{Winter:2.5}]];
 /* lessons: [title, one line, why it matters, [question, right, wrongs, explanation]] */
 const LES={
  start:["You're a sole trader","You own the business on your own. Its profit is your income.","A sole trader isn't separate from the owner in law. If the business can't pay a debt, you pay it yourself. That's the big difference from a company.",["Who is responsible for a sole trader's debts?","The owner personally",["The shareholders","The bank that lent the money","Nobody: the business is separate"],"A sole trader and the owner are the same person in law, so the owner is liable for the debts."]],
  capital:["Capital is what you put in","Your $2,000 went in as capital. You spent $350 of it on a mower.","Assets = liabilities + equity. You now have $1,650 cash and a $350 mower: $2,000 of assets, matched by your $2,000 of equity. Buying the mower swapped one asset for another.",["You spend $350 of the business's cash on a mower. What happens to total assets?","They stay the same",["They fall by $350","They rise by $350","Equity falls by $350"],"Cash goes down $350 and equipment goes up $350. One asset swaps for another, so the total doesn't change."]],
  invoice:["Earned isn't paid","You mowed a lawn and sent an invoice. That's revenue now, even though the cash comes later.","Under accrual accounting, revenue is recorded when the work is done. Money customers owe you is an asset called accounts receivable. Watch Owed to you on the main screen.",["You mow a lawn and invoice $60, payable in 14 days. What is the entry today?","Debit accounts receivable $60, credit revenue $60",["Debit cash $60, credit revenue $60","No entry until the cash arrives","Debit revenue $60, credit accounts receivable $60"],"The work is done, so revenue is earned today. The customer owes you, so accounts receivable goes up."]],
  paid:["Cash comes in","A customer paid an invoice. Your cash went up, but your revenue didn't.","The revenue was counted when you did the job. Getting paid only swaps one asset (owed to you) for another (cash).",["A customer pays a $60 invoice you sent last week. What happens to revenue?","Nothing: it was recorded when you did the job",["It goes up $60","It goes down $60","It moves to next month"],"Cash goes up and accounts receivable goes down by the same amount. Revenue was already counted."]],
  quote:["Price and demand","A lower quote wins more often, but earns less for each hour you work.","Each quote shows the trade-off. As your price rises, fewer customers say yes: the law of demand. The best price isn't always the one that wins the most jobs.",["You cut your mowing price from $80 to $60 and win more jobs. This shows…","The demand curve slopes down",["Supply has increased","Demand is perfectly inelastic","Your costs have fallen"],"A lower price means a higher quantity demanded. That's a movement along a downward-sloping demand curve."]],
  materials:["You pay before you're paid","You bought materials for a job today. The customer pays after you finish.","This gap is why profitable small businesses still run out of cash. The money you need to cover it is called working capital.",["Why can a profitable business still run out of cash?","It pays costs before customers pay it",["Profit is always lower than cash","Depreciation uses up cash","Revenue is recorded too late"],"Cash goes out for materials and wages before customers pay their invoices. Profit can be fine while the bank account is empty."]],
  gear:["An asset, not an expense","New gear lasts for years, so it goes on the balance sheet as an asset.","Each month a slice of its cost becomes depreciation expense. That spreads the cost over the years the gear helps you earn.",["You buy a $650 mower that lasts 3 years. How is it recorded today?","As an asset, depreciated over 3 years",["As a $650 expense today","As a liability","As drawings"],"Equipment is used for years, so it's an asset. Depreciation moves its cost into expenses bit by bit."]],
  fixed:["Fixed and variable costs","Insurance, rego and the phone cost the same however many lawns you mow.","Those are fixed costs. Fuel goes up with every job, so it's a variable cost. To cover your fixed costs, every job needs to earn more than its variable cost.",["Which cost is variable for a lawn-mowing business?","Fuel",["Public liability insurance","The ute's registration","The phone plan"],"Fuel rises with each extra job. The others stay the same each month."]],
  month:["Depreciation isn't cash","Last month's profit includes depreciation, but no cash left the bank for it.","The cash left when you bought the gear. Depreciation just spreads that cost over its life. That's one reason profit and cash flow differ.",["Depreciation expense this month was $40. How much cash did it use?","None",["$40","$480 for the year","It depends on the bank"],"Depreciation is a non-cash expense. The cash was spent when the asset was bought."]],
  full:["Out of hours","You had more lawns due than hours to mow them.","When demand is bigger than your capacity you can raise prices, buy faster gear or hire help. Every hour has an opportunity cost: a hedge job you take is a lawn you don't mow.",["You can mow one lawn for $50 or trim a hedge for $70 in the same hour. What is the opportunity cost of the hedge?","$50, the lawn you give up",["$70","$20","Nothing"],"Opportunity cost is the value of the next best thing you give up."]],
  hire:["The marginal worker","A casual costs the same each week whether you fill their hours or not.","Hire when the extra revenue they bring in (marginal revenue) is more than what they cost (marginal cost). If there isn't enough work, the wages eat your profit.",["A worker costs $1,200 a week and lets you do $1,000 more work. Should you keep them?","No, the extra cost is bigger than the extra revenue",["Yes, more work is always better","Yes, wages aren't an expense","It makes no difference"],"Marginal cost ($1,200) is more than marginal revenue ($1,000), so profit falls by $200 a week."]],
  late:["A late payer","An invoice is past its due date. Your profit counts it, but your bank account doesn't have it.","Chasing late invoices is part of running a business. Large receivables can leave you short of cash even in a good month.",["Which asset grows when customers pay late?","Accounts receivable",["Cash","Equipment","Drawings"],"Money owed to you stays in accounts receivable until it's paid."]],
  bad:["A bad debt","A customer never paid, so you wrote the invoice off.","The receivable is removed and a bad debt expense takes its place. Your profit falls, because the revenue you counted will never turn into cash.",["You write off a $90 invoice that will never be paid. What is the entry?","Debit bad debts expense, credit accounts receivable",["Debit revenue, credit cash","Debit cash, credit bad debts expense","No entry is needed"],"The asset (receivable) goes, and the loss is recorded as an expense."]],
  draw:["Drawings aren't an expense","You paid yourself from the business. That's drawings.","Drawings lower cash and lower your equity, but they don't touch profit. Profit measures how the business did. Drawings are what you take out of it.",["A sole trader takes $500 from the business for rent at home. How does it affect profit?","No effect on profit",["Profit falls by $500","Profit rises by $500","It's a $500 wages expense"],"Drawings reduce equity and cash, not profit."]],
  overdraft:["In overdraft","Your cash went below zero, so the bank lent you the difference.","An overdraft is a liability, and the bank charges interest on it each month. Cash planning matters as much as profit.",["The business's bank balance is −$300. Where does it go on the balance sheet?","Liabilities, as an overdraft",["Assets, as negative cash","Equity","Expenses"],"A negative bank balance is money owed to the bank: a liability."]],
  winter:["Winter is slow","Lawns hardly grow in winter, so your customers want mowing half as often.","Revenue falls but insurance, rego and any wages don't. Seasonal businesses keep cash from the busy months to get through the quiet ones.",["Why should a mowing business save cash in summer?","Revenue drops in winter but fixed costs don't",["Banks close in winter","Depreciation is higher in winter","Prices are set by the government"],"Seasonal revenue with steady fixed costs means the business needs a cash buffer."]],
  gst:["Time to think about GST","Your revenue has passed $75,000. In Australia that's the turnover where a business must register for GST.","Once registered you add GST to your prices and pay it to the ATO. Check the ATO website for the current rules and threshold.",["Who has to register for GST in Australia?","A business with GST turnover at or above the threshold",["Every sole trader","Only companies","Only businesses that import goods"],"Registration is required once turnover reaches the threshold. Below it, registering is optional."]]};
 const LES_ORDER=Object.keys(LES);

 /* ---------- state ---------- */
 const blankMon=()=>({rev:0,fuel:0,mat:0,wages:0,fixed:0,dep:0,bad:0,int:0,in:0,out:0,draw:0});
 const blank=()=>({v:1,on:0,start:"",last:0,day:0,cash:0,capital:0,draw:0,rep:1,staff:0,nid:1,gear:{},cl:[],q:[],jobs:[],inv:[],tot:blankMon(),mon:blankMon(),prev:null,les:{},log:[],busy:0,away:null});
 let st=load();
 function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}return o&&o.v===1?Object.assign(blank(),o):blank()}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}}

 const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pk=a=>a[Math.floor(Math.random()*a.length)];
 const r5=x=>Math.max(5,Math.round(x/5)*5),r10=x=>Math.max(10,Math.round(x/10)*10);
 const money=x=>(x<0?"−$":"$")+Math.round(Math.abs(x)).toLocaleString("en-AU");
 function dateOf(d){const[y,m,dd]=st.start.split("-").map(Number);return new Date(y,m-1,dd+d)}
 const seasonOf=d=>season(dateOf(d).getMonth());
 const dname=d=>dateOf(d).toLocaleDateString("en-AU",{weekday:"short",day:"numeric",month:"short"});
 const fmtDay=d=>{const n=d-st.day;return n<=0?(n<0?`overdue ${-n} day${-n>1?"s":""}`:"today"):n==1?"tomorrow":`in ${n} days`};
 function log(t){st.log.unshift([st.day,t]);st.log.length=Math.min(st.log.length,30)}
 function unlock(id){if(!st.les[id]&&LES[id]){st.les[id]={d:st.day,seen:0,ans:0};if(st.away)st.away.les++}}

 /* every money move goes through these, so the books always balance */
 const cashIn=a=>{st.cash+=a;st.mon.in+=a};
 const cashOut=a=>{st.cash-=a;st.mon.out+=a};
 const expense=(cat,a,cash)=>{st.tot[cat]+=a;st.mon[cat]+=a;if(cash)cashOut(a)};
 function revenue(who,a,terms){st.tot.rev+=a;st.mon.rev+=a;
  if(!terms){cashIn(a);return}
  const due=st.day+terms,r=Math.random();
  st.inv.push({id:st.nid++,who,amt:a,due,pay:r<.02?-1:r<.14?due+ri(5,14):due});unlock("invoice")}
 const owed=()=>st.inv.reduce((s,i)=>s+i.amt,0);
 const book=()=>Object.values(st.gear).reduce((s,g)=>s+g.c-g.dep,0);
 const totExp=o=>EXP.reduce((s,[k])=>s+o[k],0);
 function sheet(){const cash=Math.max(0,st.cash),od=Math.max(0,-st.cash),ar=owed(),eq=book(),A=cash+ar+eq,profit=st.tot.rev-totExp(st.tot),E=st.capital+profit-st.draw;
  return{cash,od,ar,eq,A,L:od,profit,E,ok:Math.abs(A-od-E)<.01}}
 function buyGear(id){const g=GEAR[id];cashOut(g.c);st.gear[id]={c:g.c,dep:0,life:g.life}}

 /* ---------- one working day ---------- */
 const speed=()=>st.gear.ride?1800:st.gear.self?800:500; // square metres an hour
 const mowH=c=>.35+c.m2/speed()*GROW[seasonOf(st.day)]+(st.gear.blower?.15:.3);
 const fuel=()=>st.gear.ride?8:5;
 const hoursOn=d=>{const w=dateOf(d).getDay();return w==0?0:w==6?4:7.5*(1+st.staff)};
 const dueToday=()=>st.cl.filter(c=>c.next<=st.day).sort((a,b)=>a.next-b.next);
 function newClient(who,street,m2,freq,price){st.cl.push({id:st.nid++,who,st:street,m2,freq,price,next:st.day+1,terms:pk([0,7,7,14,14]),n:0})}
 function makeQuote(){const s=seasonOf(st.day),who=pk(WHO),street=ri(2,98)+" "+pk(STREETS);
  if(Math.random()<.5){const m2=r10(rnd(150,s=="Spring"||s=="Summer"?900:650));st.q.push({id:st.nid++,k:"mow",who,st:street,m2,freq:Math.random()<.45?7:14,exp:st.day+4,s:"new"});return}
  const w=LAND.map(l=>(l[6][s]||1)*(!l[1]||st.gear[l[1]]?1:.4)),tw=w.reduce((a,b)=>a+b,0);let x=Math.random()*tw,i=0;while((x-=w[i])>0)i++;
  const l=LAND[i];st.q.push({id:st.nid++,k:"land",who,st:street,t:l[0],need:l[1],h:ri(l[2],l[3]),mat:r10(rnd(l[4],l[5]))*(l[5]?1:0),exp:st.day+4,s:"new"})}
 function options(q){if(q.k=="mow"){const base=30+q.m2*.085,h=mowH(q);return MOWX.map((m,i)=>{const p=r5(base*m);return{p,win:WINS[i],hr:(p-fuel())/h}})}
  return RATES.map((r,i)=>{const p=r10(q.mat+q.h*r);return{p,win:WINS[i],hr:(p-q.mat)/q.h}})}
 const winChance=w=>Math.min(.97,w*st.rep);
 function monthEnd(){/* depreciation and interest belong to the month that is closing */
  Object.values(st.gear).forEach(g=>{const d=Math.min(g.c/g.life,g.c-g.dep);if(d>0){g.dep+=d;expense("dep",d)}});
  if(st.cash<0)expense("int",-st.cash*.01,true);
  st.prev={m:dateOf(st.day-1).toLocaleDateString("en-AU",{month:"long"}),...st.mon};st.mon=blankMon();unlock("month")}
 function fixedCosts(){FIXED.forEach(([,a])=>expense("fixed",a,true))}
 function day1(){const A=st.away,date=dateOf(st.day),s=season(date.getMonth());
  if(st.day>0&&date.getDate()==1){monthEnd();fixedCosts()}
  if(s=="Winter")unlock("winter");if(st.day==3)unlock("fixed");
  /* customers pay, or don't */
  st.inv=st.inv.filter(i=>{if(i.pay>=0&&i.pay<=st.day){cashIn(i.amt);unlock("paid");if(A)A.paid+=i.amt;return false}
   if(st.day>i.due)unlock("late");
   if(i.pay<0&&st.day>=i.due+30){st.tot.bad+=i.amt;st.mon.bad+=i.amt;unlock("bad");log(`${i.who} never paid. ${money(i.amt)} written off.`);return false}
   return true});
  /* replies to quotes, and enquiries that went elsewhere */
  st.q=st.q.filter(q=>{if(q.s=="sent"&&q.dec<=st.day){if(Math.random()<q.win){
     if(q.k=="mow"){newClient(q.who,q.st,q.m2,q.freq,q.price);log(`${q.who} said yes. ${q.st} joins your round.`)}
     else{if(q.mat){expense("mat",q.mat,true);unlock("materials")}st.jobs.push({id:q.id,who:q.who,st:q.st,t:q.t,h:q.h,left:q.h,price:q.price});log(`${q.who} said yes: ${q.t.toLowerCase()} at ${q.st}.`)}
     if(A)A.won++}else{log(`${q.who} went with someone cheaper.`);if(A)A.lost++}return false}
   if(q.s=="new"&&q.exp<st.day)return false;return true});
  /* the work */
  let h=hoursOn(st.day);const cap=h;
  if(h>0){const due=dueToday();let skipped=0;
   for(const c of due){const t=mowH(c);if(h>=t*.8){h-=t;expense("fuel",fuel(),true);revenue(c.who,c.price,c.terms);c.next=st.day+c.freq*GAP[s];c.n++;st.rep=Math.min(1.3,st.rep+.004);if(A){A.mow++;A.earn+=c.price}}else skipped++}
   if(skipped)unlock("full");
   for(const j of st.jobs){if(h<=.25)break;const t=Math.min(h,j.left);j.left-=t;h-=t;
    if(j.left<=.01){revenue(j.who,j.price,7);log(`Finished: ${j.t.toLowerCase()} at ${j.st}. Invoiced ${money(j.price)}.`);if(A){A.land++;A.earn+=j.price}}}
   st.jobs=st.jobs.filter(j=>j.left>.01);
   st.busy=Math.round((cap-h)/cap*100)}
  /* lawns left too long find another mower */
  st.cl=st.cl.filter(c=>{if(st.day-c.next>7){st.rep=Math.max(.7,st.rep-.08);log(`${c.who} at ${c.st} found another mower. Their lawn waited too long.`);if(A)A.gone++;return false}return true});
  /* wages on Friday */
  if(date.getDay()==5&&st.staff)expense("wages",st.staff*WAGE*WEEK_H,true);
  /* new enquiries */
  if(date.getDay()!=0&&st.q.filter(q=>q.s=="new").length<4&&Math.random()<.42*DEMAND[s]*st.rep){makeQuote();if(A)A.q++}
  if(st.cash<0)unlock("overdraft");if(st.tot.rev>=75000)unlock("gst");
  st.day++}

 /* real time to game days: one a minute while open, up to a week caught up after time away */
 function advance(){if(!st.on)return 0;const now=Date.now();let n=Math.floor((now-st.last)/DAY_MS);if(n<=0)return 0;
  if(n>CATCH){st.last=now-CATCH*DAY_MS;n=CATCH}
  for(let i=0;i<n;i++)day1();st.last+=n*DAY_MS;save();return n}

 function begin(){const d=new Date(),p=x=>String(x).padStart(2,"0");st=blank();st.on=1;st.start=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;st.last=Date.now();
  st.cash=st.capital=CAPITAL;st.mon.in+=CAPITAL;buyGear("push");fixedCosts();
  [["Mrs Nguyen","12 Banksia St",300,14,50],["Dave","27 Wattle Ave",220,7,45],["the Sharmas","8 Waratah Rd",450,14,65]].forEach(c=>newClient(...c));
  st.cl.forEach((c,i)=>c.next=i);
  st.q.push({id:st.nid++,k:"mow",who:"Mr Patel",st:"41 Banksia St",m2:350,freq:14,exp:4,s:"new"});
  unlock("start");unlock("capital");log("You started Green Lawn & Garden with $2,000 and a push mower.");save()}

 /* ---------- views ---------- */
 let H={},page=0;
 const plural=(n,w)=>`${n} ${w}${n==1?"":"s"}`;
 function newLesson(){return LES_ORDER.find(k=>st.les[k]&&!st.les[k].seen)}
 function hero(){
  if(!st.on)return`<p class="hq">You're a sole trader with a push mower, a ute and three lawns down the street. Your round keeps going while you're away.</p><button class="btn full big" data-a="go">Start your round</button><p class="mute small bzfine">Learn accrual accounting, cash flow, depreciation and pricing by running it.</p>`;
  const sh=sheet(),plan=dueToday(),frac=Math.min(1,(Date.now()-st.last)/DAY_MS),hrs=hoursOn(st.day),s=seasonOf(st.day);
  const now=!hrs?"Day off. The mower's resting.":plan.length?`Mowing ${plan[Math.min(plan.length-1,Math.floor(frac*plan.length))].st}`:st.jobs.length?`${st.jobs[0].t} at ${st.jobs[0].st}`:"No lawns due today. Quiet day.";
  const nl=newLesson(),nq=st.q.filter(q=>q.s=="new").length;
  const btn=nl?`<button class="btn full big" data-a="les" data-id="${nl}">New lesson: ${LES[nl][0]}</button>`:nq?`<button class="btn full big" data-a="jump" data-i="1">Answer ${plural(nq,"quote")}</button>`:`<button class="btn ghost full" data-a="jump" data-i="0">See your round</button>`;
  return`<div class="bzday"><b>${dname(st.day)}</b><span>${s} · day ${st.day+1}</span></div>
  <div class="bzlawn ${hrs?"":"off"}" aria-hidden="true"><i style="width:${hrs?frac*100:0}%"></i><span class="bzmow" style="left:${hrs?frac*100:0}%">${MOWER}</span></div>
  <p class="bznow" id="bznow">${now}</p>
  <div class="bzstats"><div><span>Cash</span><b class="${st.cash<0?"neg":""}">${money(st.cash)}</b></div><div><span>Owed to you</span><b>${money(sh.ar)}</b></div><div><span>Profit this month</span><b class="${st.mon.rev-totExp(st.mon)<0?"neg":""}">${money(st.mon.rev-totExp(st.mon))}</b></div></div>
  ${btn}`}
 const MOWER='<svg viewBox="0 0 32 24"><path d="M5 9h15l3 7H6z" fill="currentColor"/><path d="M20 9 27 2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="9" cy="18" r="3.4" fill="currentColor"/><circle cx="21" cy="18" r="3.4" fill="currentColor"/></svg>';
 function pRound(){const s=seasonOf(st.day),gap=GAP[s];
  const rows=st.cl.slice().sort((a,b)=>a.next-b.next).map(c=>{const late=c.next<st.day;return`<div class="row-l bzrow" style="--c:${late?"var(--bad)":"var(--econ)"}"><span class="dot"></span><div><span>${c.m2} m² · ${c.freq*gap==7?"weekly":c.freq*gap==14?"fortnightly":"monthly"} · ${money(c.price)}</span><b>${c.who}</b><em>${c.st}</em></div><small class="${late?"neg":""}">${fmtDay(c.next)}</small></div>`}).join("");
  const jobs=st.jobs.map(j=>`<div class="bzjob"><div><b>${j.t}</b><span>${j.who}, ${j.st} · ${money(j.price)}</span></div><div class="bzbar"><i style="width:${Math.round((1-j.left/j.h)*100)}%"></i></div></div>`).join("");
  return`<div class="pgh"><h2>Your round</h2><span class="tag">${plural(st.cl.length,"lawn")}</span></div>
  <p class="mute small pgp">${7.5*(1+st.staff)} hours a work day${st.staff?` with ${plural(st.staff,"worker")}`:""}${st.day>1?` · ${st.busy}% busy last work day`:""}${gap>1?" · winter: lawns need half as many mows":""}</p>
  ${rows?`<div class="list">${rows}</div>`:`<p class="mute">No lawns on your round. Answer a quote to win some.</p>`}
  ${jobs?`<h3 class="bzh3">Landscaping jobs</h3><div class="bzjobs">${jobs}</div>`:""}
  ${st.log.length?`<h3 class="bzh3">Latest</h3><ul class="bzlog">${st.log.slice(0,5).map(([d,t])=>`<li><span>${dname(d)}</span>${t}</li>`).join("")}</ul>`:""}`}
 function pQuotes(){const qs=st.q.map(q=>{const title=q.k=="mow"?`Mow ${q.m2} m², ${q.freq==7?"weekly":"fortnightly"}`:q.t,
   detail=q.k=="mow"?`About ${Math.round(mowH(q)*60)} minutes a visit, ${money(fuel())} fuel.`:`About ${plural(q.h,"hour")}${q.mat?`, ${money(q.mat)} of materials paid up front`:""}.`;
   let body;
   if(q.s=="sent")body=`<p class="bzsent">Quoted ${money(q.price)}. They'll reply tomorrow.</p>`;
   else if(q.need&&!st.gear[q.need])body=`<p class="bzsent">You need a ${GEAR[q.need].n.toLowerCase()} for this one.</p><button class="link" data-a="pass" data-id="${q.id}">Let it go</button>`;
   else body=`<div class="bzopts">${options(q).map((o,i)=>`<button class="bzopt${i==1?" mid":""}" data-a="quote" data-id="${q.id}" data-i="${i}"><b>${money(o.p)}</b><span>Wins ${Math.round(winChance(o.win)*100)}%</span><span>${money(o.hr)} an hour</span></button>`).join("")}</div><button class="link" data-a="pass" data-id="${q.id}">Pass</button>`;
   return`<div class="card bzq"><span class="tag">${q.k=="mow"?"Mowing":"Landscaping"} · ${q.who}, ${q.st}</span><h3>${title}</h3><p class="mute small">${detail}</p>${body}</div>`}).join("");
  return`<div class="pgh"><h2>Quotes</h2><span class="tag">${seasonOf(st.day)}</span></div>${qs||`<p class="mute pgp">No enquiries right now. Spring brings the most.</p>`}<p class="mute small pgp">Pick a price. Cheaper wins more often but earns less an hour.</p>`}
 function pGear(){const rows=SHOP.map(id=>{const g=GEAR[id],own=st.gear[id];
   const act=own?`<small>Worth ${money(own.c-own.dep)}</small>`:g.need&&!st.gear[g.need]?`<small>Needs ${GEAR[g.need].n.toLowerCase()}</small>`:`<button class="btn ghost bzbuy" data-a="buy" data-id="${id}" ${st.cash<g.c?"disabled":""}>${money(g.c)}</button>`;
   return`<div class="row-l bzrow" style="--c:${own?"var(--econ)":"var(--line)"}"><span class="dot"></span><div><b>${g.n}</b><em>${g.d}</em></div>${act}</div>`}).join("");
  const wk=WAGE*WEEK_H;
  return`<div class="pgh"><h2>Gear and help</h2></div><div class="list">${rows}</div>
  <h3 class="bzh3">Casual workers: ${st.staff}</h3><p class="mute small">$${WAGE} an hour, ${WEEK_H} hours a week: ${money(wk)} every Friday, busy or not.</p>
  <div class="bztwo"><button class="btn" data-a="hire" ${st.staff>=3?"disabled":""}>Hire one</button><button class="btn ghost" data-a="fire" ${st.staff?"":"disabled"}>Let one go</button></div>
  <h3 class="bzh3">Pay yourself</h3><p class="mute small">Money you take out is drawings. You've taken ${money(st.draw)} so far.</p>
  <div class="bztwo"><button class="btn ghost" data-a="draw" data-n="200" ${st.cash<200?"disabled":""}>Take $200</button><button class="btn ghost" data-a="draw" data-n="500" ${st.cash<500?"disabled":""}>Take $500</button></div>`}
 const tr=(l,v,c)=>`<tr class="${c||""}"><td>${l}</td><td>${typeof v=="number"?money(v):v}</td></tr>`;
 function pBooks(){const m=st.mon,b=sheet(),mn=dateOf(st.day).toLocaleDateString("en-AU",{month:"long"}),p=m.rev-totExp(m);
  return`<div class="pgh"><h2>Books</h2><span class="tag">${b.ok?"Balanced ✓":"Check"}</span></div>
  <h3 class="bzh3">Income statement · ${mn}</h3><table class="bzt">${tr("Revenue earned",m.rev,"b")}${EXP.filter(([k])=>m[k]).map(([k,l])=>tr(l,-m[k])).join("")}${tr(p<0?"Loss":"Profit",p,"tot")}</table>
  <h3 class="bzh3">Cash · ${mn}</h3><table class="bzt">${tr("Cash in",m.in)}${tr("Cash out",-m.out)}${m.draw?tr("of which drawings",-m.draw,"sub"):""}${tr("Change",m.in-m.out,"tot")}</table>
  <h3 class="bzh3">Balance sheet · today</h3><table class="bzt">${tr("Cash",b.cash)}${tr("Owed to you",b.ar)}${tr("Equipment after depreciation",b.eq)}${tr("Total assets",b.A,"tot")}${tr("Overdraft",b.od)}${tr("Total liabilities",b.L,"tot")}${tr("Capital you put in",st.capital)}${tr("Profit since you started",b.profit)}${tr("Drawings",-st.draw)}${tr("Total equity",b.E,"tot")}</table>
  <p class="mute small pgp">Assets ${money(b.A)} = liabilities ${money(b.L)} + equity ${money(b.E)}.</p>
  ${st.prev?`<p class="small pgp">${st.prev.m}: revenue ${money(st.prev.rev)}, profit ${money(st.prev.rev-totExp(st.prev))}, cash ${money(st.prev.in-st.prev.out)}.</p>`:""}
  <button class="link bzreset" data-a="reset">Start the business again</button>`}
 function pLessons(){const got=LES_ORDER.filter(k=>st.les[k]);
  return`<div class="pgh"><h2>Lessons</h2><span class="tag">${got.length} of ${LES_ORDER.length}</span></div>
  <div class="list">${got.map(k=>{const l=st.les[k];return`<button class="row-l bzrow" data-a="les" data-id="${k}" style="--c:${l.seen?"var(--line)":"var(--hi)"}"><span class="dot"></span><div><span>${l.seen?(l.ans?"Answered":"Read"):"New"}</span><b>${LES[k][0]}</b></div><small>›</small></button>`}).join("")}</div>
  <p class="mute small pgp">More unlock as things happen in your business.</p>`}

 const PAGES=[["Round",pRound],["Quotes",pQuotes],["Gear",pGear],["Books",pBooks],["Lessons",pLessons]];
 function render(){const root=document.getElementById("bizroot");if(!root)return;const sw=document.getElementById("bzsw"),x=sw?sw.scrollLeft:0;
  document.getElementById("bzhero").innerHTML=hero();
  const body=document.getElementById("bzbody");
  if(!st.on){body.innerHTML="";return}
  if(!sw){body.innerHTML=`<div class="swipe" id="bzsw" aria-label="Swipe for more">${PAGES.map(([l,f],i)=>`<section class="pg" aria-label="${l}" data-i="${i}">${f()}</section>`).join("")}</div><div class="dots" role="tablist">${PAGES.map(([l],i)=>`<button role="tab" data-i="${i}" aria-label="${l}"><i></i><span>${l}</span></button>`).join("")}</div>`;wire()}
  else{[...sw.children].forEach((s,i)=>s.innerHTML=PAGES[i][1]());sw.scrollLeft=x}
  mark()}
 function mark(){const sw=document.getElementById("bzsw");if(!sw)return;const dots=[...document.querySelectorAll("#bzbody .dots button")],i=Math.round(sw.scrollLeft/(sw.firstElementChild.offsetWidth+12));page=i;
  dots.forEach((b,j)=>{b.classList.toggle("on",j===i);b.setAttribute("aria-selected",j===i)});const pg=sw.children[i];if(pg)sw.style.height=pg.offsetHeight+4+"px"}
 function jump(i){const sw=document.getElementById("bzsw");if(!sw)return;sw.scrollTo({left:sw.children[i].offsetLeft-sw.firstElementChild.offsetLeft,behavior:"smooth"});sw.scrollIntoView({behavior:"smooth",block:"start"})}
 function wire(){const sw=document.getElementById("bzsw");
  sw.addEventListener("scroll",()=>{cancelAnimationFrame(sw._r);sw._r=requestAnimationFrame(mark)},{passive:true});
  document.querySelectorAll("#bzbody .dots button").forEach((b,i)=>b.onclick=()=>jump(i))}

 /* sheets: a lesson, or what happened while you were away */
 function openSheet(html){const sh=document.getElementById("sheet");sh.hidden=false;sh.innerHTML=`<div class="sheet-bg" id="bzsbg"><div class="sheet" role="dialog" aria-modal="true">${html}</div></div>`;
  const close=()=>{sh.hidden=true;sh.innerHTML="";render()};
  sh.querySelector("#bzsbg").onclick=e=>{if(e.target.id=="bzsbg"||e.target.closest("[data-close]"))close()};return sh}
 function lesson(id){const L=LES[id],s=st.les[id];if(!L||!s)return;s.seen=1;save();
  const sh=openSheet(`<div class="sh-h"><span class="tag">Lesson · ${s.ans?"answered":"one quick question"}</span><button class="iconbtn" data-close aria-label="Close">${H.ic("x")}</button></div>
   <h2>${L[0]}</h2><p class="bzlead">${L[1]}</p><details class="bzwhy"><summary>Why it matters</summary><p>${L[2]}</p></details><div class="card bzlq" id="bzlq"></div><button class="btn full" data-close style="margin-top:14px">Back to the business</button>`);
  const[q,r,w,x]=L[3];H.quiz(sh.querySelector("#bzlq"),mk(q,r,w,x),ok=>{if(!st.les[id].ans){st.les[id].ans=1;save();StudyXP.margin.answer(ok)}})}
 function awaySheet(n,A){const parts=[A.mow&&`Mowed ${plural(A.mow,"lawn")}`,A.land&&`finished ${plural(A.land,"landscaping job")}`].filter(Boolean).join(" and ");
  openSheet(`<div class="sh-h"><span class="tag">While you were away</span><button class="iconbtn" data-close aria-label="Close">${H.ic("x")}</button></div>
   <h2>${plural(n,"working day")} went by</h2>
   <ul class="bzaway">${parts?`<li>${parts}. You earned ${money(A.earn)}.</li>`:"<li>No work was due.</li>"}${A.paid?`<li>Customers paid you ${money(A.paid)}.</li>`:""}${A.won?`<li>${plural(A.won,"customer")} said yes to your quotes.</li>`:""}${A.lost?`<li>${plural(A.lost,"customer")} went with someone cheaper.</li>`:""}${A.q?`<li>${plural(A.q,"new enquiry")} waiting.</li>`.replace("enquirys","enquiries"):""}${A.gone?`<li class="neg">${plural(A.gone,"customer")} left: their lawns waited too long.</li>`:""}${A.les?`<li>${plural(A.les,"new lesson")} unlocked.</li>`:""}</ul>
   <button class="btn full big" data-close>Back to the round</button>`)}

 function act(e){const b=e.target.closest("[data-a]");if(!b||b.disabled)return;const a=b.dataset.a,id=b.dataset.id;
  if(a=="go"){begin();render();return}
  if(a=="mowme")return mowGame();
  if(a=="mowstrip")return mowStrip();
  if(a=="les")return lesson(id);
  if(a=="jump")return jump(+b.dataset.i);
  if(a=="quote"){const q=st.q.find(x=>x.id==id);if(!q)return;const o=options(q)[+b.dataset.i];q.s="sent";q.price=o.p;q.win=winChance(o.win);q.dec=st.day+1;unlock("quote")}
  else if(a=="pass")st.q=st.q.filter(x=>x.id!=id);
  else if(a=="buy"){const g=GEAR[id];if(st.gear[id]||st.cash<g.c)return;buyGear(id);unlock("gear");log(`Bought a ${g.n.toLowerCase()} for ${money(g.c)}.`)}
  else if(a=="hire"){st.staff++;unlock("hire");log("Hired a casual worker.")}
  else if(a=="fire"){st.staff=Math.max(0,st.staff-1);log("Let a casual worker go.")}
  else if(a=="draw"){const n=+b.dataset.n;if(st.cash<n)return;cashOut(n);st.mon.draw+=n;st.draw+=n;unlock("draw");H.toast&&H.toast(`You took ${money(n)} for yourself`)}
  else if(a=="reset"){if(b.dataset.sure){try{localStorage.removeItem(KEY)}catch(x){}st=blank();document.getElementById("bzbody").innerHTML="";render();return}b.dataset.sure=1;b.textContent="Tap again to wipe this business";return}
  save();render()}


 /* "Mow a lawn yourself": a small hands-on activity. The student mows a front lawn strip by strip and watches
    the money side of one job build up: revenue on the invoice, fuel as a variable cost, and what's left per hour.
    It doesn't touch the saved business. Figures are made-up examples. */
 const MG={price:60,strips:6,fuel:.5,min:5};let mg=null;
 function mowGame(){const el=document.getElementById("bzmg");if(!el)return;mg={done:0,busy:false};
  el.innerHTML=`<div class="card bzmg"><h3>Mow the front lawn at Elm Street</h3><p class="mute small">The customer pays ${money(MG.price)}. Tap the lawn, or the button, to mow one strip at a time.</p>
  <div class="bzmgl" data-a="mowstrip" role="button" aria-label="Mow the next strip">${Array.from({length:MG.strips},(_,i)=>`<div class="bzmgs"><i></i><span class="bzmgm${i%2?" back":""}">${MOWER}</span></div>`).join("")}</div>
  <div class="bzstats bzmgt"><div><span>Time</span><b id="mgt">0 min</b></div><div><span>Fuel</span><b id="mgf">$0.00</b></div><div><span>Invoice</span><b id="mgr">$0</b></div></div>
  <button class="btn full" data-a="mowstrip" id="mgb">Mow strip 1 of ${MG.strips}</button><p id="mgx" class="expl" hidden></p></div>`;
  el.scrollIntoView({behavior:"smooth",block:"start"})}
 function mowStrip(){if(!mg||mg.busy||mg.done>=MG.strips)return;const el=document.getElementById("bzmg"),row=el.querySelectorAll(".bzmgs")[mg.done];if(!row)return;
  mg.busy=true;row.classList.add("go");const q=s=>el.querySelector(s);q("#mgb").disabled=true;
  setTimeout(()=>{mg.done++;mg.busy=false;const d=mg.done,fuel=d*MG.fuel,mins=d*MG.min;
   q("#mgt").textContent=mins+" min";q("#mgf").textContent=money2(fuel);
   if(d<MG.strips){q("#mgb").disabled=false;q("#mgb").textContent=`Mow strip ${d+1} of ${MG.strips}`;return}
   const left=MG.price-fuel,hr=left/(mins/60);q("#mgr").textContent=money(MG.price);q("#mgb").hidden=true;
   const x=q("#mgx");x.hidden=false;x.innerHTML=`<b>Lawn done in ${mins} minutes.</b> You invoice ${money(MG.price)}. That's revenue now, even if the customer pays next week. Fuel cost ${money2(fuel)}, a variable cost that grows with every strip. So this job adds ${money2(left)}, about ${money(hr)} an hour, before fixed costs like insurance, rego and your phone, which you pay however many lawns you mow.<br><button class="btn ghost" data-a="mowme" style="margin-top:10px">Mow it again</button>`},1300)}
 const money2=x=>"$"+x.toFixed(2);
 let gen=0;
 function tick(g){if(g!==gen||!document.getElementById("bizroot"))return;const n=advance();if(n)render();else if(st.on){const f=Math.min(1,(Date.now()-st.last)/DAY_MS),l=document.querySelector(".bzlawn");if(l&&!l.classList.contains("off")){l.firstElementChild.style.width=f*100+"%";l.lastElementChild.style.left=f*100+"%"}}
  setTimeout(()=>tick(g),1000)}

 function open(view,helpers){H=helpers||{};st=load();
  view.innerHTML=`<div id="bizroot"><header class="cband plate pe pad">${H.WAVES||""}<a class="back" href="#home">${H.ic("back")}Home</a><h1 class="bzh1">Green Lawn &amp; Garden</h1><p>Your sole-trader round. It keeps working while you're away.</p></header>
   <div class="pad"><div class="hero bzhero" id="bzhero"></div><button class="btn ghost full bzmgo" data-a="mowme">Mow a lawn yourself</button><div id="bzmg"></div><div id="bzbody"></div><p class="foot">Prices, wages and costs are made-up examples.</p></div></div>`;
  view.querySelector("#bizroot").addEventListener("click",act);
  st.away={mow:0,land:0,earn:0,paid:0,won:0,lost:0,q:0,gone:0,les:0};const n=advance(),A=st.away;st.away=null;
  render();if(n>=2)awaySheet(n,A);
  const g=++gen;setTimeout(()=>tick(g),1000)}

 /* for the smoke test: run n days straight away and report anything that doesn't add up */
 function _test(n){begin();const bad=[];for(let i=0;i<n;i++){
   if(i%9==0){const q=st.q.find(x=>x.s=="new"&&(!x.need||st.gear[x.need]));if(q){const o=options(q)[i%3];q.s="sent";q.price=o.p;q.win=winChance(o.win);q.dec=st.day+1}}
   if(i==30&&st.cash>650&&!st.gear.self)buyGear("self");if(i==60)st.staff=1;if(i==200)st.staff=0;if(i==90&&st.cash>200){cashOut(200);st.mon.draw+=200;st.draw+=200}
   day1();const b=sheet();if(!b.ok)bad.push(`day ${st.day}: assets ${b.A} vs ${b.L+b.E}`);if(/NaN|undefined|Infinity/.test(JSON.stringify(b)+JSON.stringify(st)))bad.push(`day ${st.day}: bad number`);if(bad.length)break}
  save();return bad}
 return{open,_test,LES,GEAR}})();
