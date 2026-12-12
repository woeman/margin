/* Macro tour (#tour, #tour-mise, #tour-glowstead): a guided tutorial on unemployment, inflation and
   aggregate demand and supply, told through the two games on this site. Mise (Blake's restaurants) shows
   demand: a boom and a downturn. Glowstead (the farm) shows supply: a drought, a good season and a new
   harvester. Part 3 links them (the farm's costs reach the menu) and Part 4 adds the RBA.
   One step per screen, with an AD/AS graph that slides to each scenario and a check question.
   Mise and Glowstead each have a button that opens this page; the hash says which game sent the student,
   so the back link returns there. Progress is kept on this device under margin-tour-v1.
   Every game number on this page is made up to show the direction of a change. */
const Tour=(()=>{
 const KEY="margin-tour-v1";
 /* line y=a+b*x clipped to the 0..10 box (app.js keeps its own copy inside its block) */
 const clip=(a,b)=>{const qa=(0-a)/b,qb=(10-a)/b,q0=Math.max(0,Math.min(qa,qb)),q1=Math.min(10,Math.max(qa,qb));return q0<q1?[q0,a+b*q0,q1,a+b*q1]:null};
 const GAME={mise:{n:"Mise",url:"https://woeman.github.io/mise/#sam-more"},glowstead:{n:"Glowstead",url:"https://woeman.github.io/glowstead/"}};
 const SRC={cpi:"https://www.abs.gov.au/statistics/economy/price-indexes-and-inflation/consumer-price-index-australia/latest-release",
  lf:"https://www.abs.gov.au/statistics/labour/employment-and-unemployment/labour-force-australia/latest-release",
  rba:"https://www.rba.gov.au/monetary-policy/about.html"};
 const ext=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;

 /* g: the graph for the step. ds shifts AD, ss shifts SRAS (right is +), lr shifts LRAS.
    who: [speaker, line]. act: an optional button that moves the graph again (the RBA steps). */
 const STEPS=[
  {id:"start",slot:"town",em:"gdp",live:["crew","menu","crate"],art:[["glow-homestead","Glowstead's homestead at golden hour","Glowstead, the farm out of town"],["mise-pass","Chefs plating at the pass in Mise's kitchen","Mise: Blake's kitchen"],["mise-room","The dining room at Mise","Mise: the dining room"]],part:"Start here",h:"One town, two businesses, one economy",g:{},
   p:["Two games on this site share a town. In <b>Mise</b>, Blake runs two restaurants for you and Frank. <b>Glowstead</b> is a farm out of town, powered by Mabel, a small reactor. The farm grows produce, the restaurants buy it, and the town's households eat out and buy food.",
    "Macroeconomics looks at all of that at once. In this tour you'll watch three things move: <b>real GDP</b> (how much the whole economy produces), the <b>price level</b> (and so inflation) and <b>unemployment</b>."],
   see:"Aggregate demand (AD) is all the spending in the economy: C + I + G + (X − M). Short-run aggregate supply (SRAS) is what firms will produce at each price level, given their costs. Long-run aggregate supply (LRAS) is potential output: what the economy can make with its workers, machines and know-how. Here all three meet, so the town is at potential output and unemployment is at its natural rate.",
   q:["Where AD, SRAS and LRAS all meet, the economy is…",["At potential output, with unemployment at its natural rate","In a recession, with high cyclical unemployment","Booming, with unemployment below its natural rate","Short of money, so prices must fall"],0,"This is long-run equilibrium: real GDP equals potential output, so there's no cyclical unemployment. Some unemployment remains: people between jobs (frictional) and people whose skills don't match the jobs on offer (structural)."]},

  {id:"boom",em:"demand-supply",fx:"glow",live:["crew","menu"],art:[["mise-busy","A full dining room at Mise, waiters carrying plates","A booked-out night at Mise"],["mise-function","A long table set for a function","Functions booked weeks ahead"]],part:"Part 1 · Mise · Demand",h:"A boom fills the dining room",g:{ds:1.5},
   who:["blake","We're booked out three weeks ahead. I've put on two more casual shifts, and I'd like to lift the menu prices a little. People are paying it."],
   p:["Wages are up across town and households feel confident, so more of them eat out. That is more consumption (C), so aggregate demand shifts right.",
    "Blake needs more staff to serve the extra diners, so jobs grow and unemployment falls. With every table full, he can raise prices without losing bookings. When spending grows faster than the economy can produce, prices are pulled up. This is <b>demand-pull inflation</b>."],
   see:"AD shifts right. Real GDP rises past potential (an inflationary gap), the price level rises and unemployment falls below its natural rate.",
   q:["During the boom, Blake raises menu prices because the restaurant is full every night. What kind of inflation is this?",["Demand-pull inflation","Cost-push inflation","Deflation","Disinflation"],0,"Spending rose faster than what the economy could produce, so prices were pulled up. Cost-push inflation comes from rising costs instead."]},

  {id:"slump",em:"demand-supply",live:["crew","menu"],art:[["mise-quiet","A nearly empty dining room at lunchtime","A quiet lunch at Mise"],["mise-closing","Chairs on tables after an early close","Closing early on a quiet night"]],part:"Part 1 · Mise · Demand",h:"A downturn empties the tables",g:{ds:-1.5},
   who:["blake","Tuesday was half empty again. I've cut the casual roster back, and we're running a two-course deal to fill seats."],
   p:["Now households are worried about their jobs and their mortgages, so they cut back. Eating out is one of the first things to go. Consumption falls, and aggregate demand shifts left.",
    "With fewer diners, Blake needs fewer staff. The casual waiters and kitchen hands who lose shifts didn't do anything wrong: there just isn't enough spending. This is <b>cyclical unemployment</b>. Deals and discounts mean prices rise more slowly, so inflation eases."],
   see:"AD shifts left. Real GDP falls below potential (a recessionary gap), unemployment rises above its natural rate and the price level is lower than it would have been.",
   q:["A casual waiter loses their shifts at Mise because bookings fell in a downturn. Which type of unemployment is this?",["Cyclical","Frictional","Structural","Seasonal"],0,"It comes from the business cycle: too little spending across the economy. When demand recovers, the shifts come back."]},

  {id:"types",em:"unemployment-inflation",live:["crew"],art:[["mise-pass","Chefs plating at the pass","Who's working, and who isn't?"]],staff:[["head-chef","A chef","Between jobs?"],["kitchen-hand","A kitchen hand","Skills still wanted?"],["r-bartender-1","A casual bartender","Shifts cut?"]],part:"Part 1 · Mise · Unemployment",h:"Not every empty roster spot is the same",g:{ds:-1.5},
   p:["The ABS counts someone as unemployed if they had no work in the survey week, had actively looked for work in the four weeks before, and were available to start. Economists then sort unemployment by its cause."],
   list:[["Frictional","between jobs.","A chef who left Trattoria Pronto on Friday and starts at a new restaurant next month."],
    ["Structural","their skills or location don't match the jobs on offer.","A bookkeeper whose work is now done by software, who needs new skills to find a job."],
    ["Cyclical","too little spending in a downturn.","The casuals Blake cut when bookings fell."]],
   see:"Only cyclical unemployment shows up as a gap on the AD/AS graph. Frictional and structural unemployment exist even at potential output. Together they make the natural rate of unemployment.",
   q:["Mise switches to tablet ordering, and two order-takers can't find similar work without new skills. Which type of unemployment is this?",["Structural","Cyclical","Frictional","Seasonal"],0,"Their skills no longer match the jobs on offer. It doesn't go away when spending recovers; retraining helps."]},

  {id:"drought",slot:"drought",em:"unemployment-inflation",fx:"dust",live:["crate","crew"],art:[["glow-dry","A dry red-dirt paddock with an empty table","Glowstead in the dry"],["glow-beds","Empty raised beds in dry red soil","Beds left empty"]],part:"Part 2 · Glowstead · Supply",h:"A drought hits the farm",g:{ss:-1.5},
   who:["farm","No rain for six weeks. We're carting water, the diesel bill for the pumps keeps climbing, and half the paddock won't make it to harvest."],
   p:["Glowstead grows food for the whole town. In a drought every crate costs more to grow: water has to be carted, pumps burn more diesel, and some crops fail. When it costs more to produce at every price level, short-run aggregate supply shifts left.",
    "Now two bad things happen at once. Less is produced, so output falls and some farm hands lose work. And because produce is scarce and costs are up, prices rise. Rising prices with falling output is called <b>stagflation</b>."],
   see:"SRAS shifts left. Real GDP falls below potential, unemployment rises and the price level rises, all at the same time.",
   q:["A jump in fuel prices raises costs for farms right across the country. In the AD/AS model, what happens in the short run?",["SRAS shifts left: prices rise and output falls","AD shifts right: prices and output both rise","SRAS shifts right: prices fall and output rises","Only LRAS moves, so nothing changes in the short run"],0,"Higher costs make firms supply less at every price level. That's a leftward SRAS shift: stagflation, with higher prices and fewer jobs."]},

  {id:"rain",em:"demand-supply",fx:"rain",live:["crate","crew"],art:[["glow-green","Rows of green crops on red earth after rain","Glowstead after good rain"]],part:"Part 2 · Glowstead · Supply",h:"Rain, and cheaper diesel",g:{ss:1},
   who:["farm","Best season in years. The dams are full and diesel's come back down. The crates are stacking up faster than we can sell them."],
   p:["The opposite shock is good news on both counts. Lower costs mean farms supply more at every price level, so SRAS shifts right.",
    "Output rises, more hands are needed for the harvest, and with more produce on the market, prices ease. A favourable supply shock brings lower inflation and lower unemployment together."],
   see:"SRAS shifts right. Real GDP rises and the price level falls compared with where it started.",
   q:["Why is a favourable supply shock good news for both inflation and unemployment?",["Lower costs let firms produce more at lower prices, so output rises and prices ease","More spending pushes prices up but creates jobs","It forces the RBA to cut the cash rate","It shifts AD to the right"],0,"SRAS moves right along the downward-sloping AD curve: more output (more jobs) at a lower price level. A demand shock can't do that, because it moves prices and output in the same direction."]},

  {id:"harvester",em:"gdp",live:["crate","crew"],art:[["glow-harvester","A new harvester on the farm","Glowstead's new harvester"],["glow-yard","The farmyard with room to grow","New paddocks out the back"]],part:"Part 2 · Glowstead · Long run",h:"A new harvester grows the economy",g:{ss:1,lr:1,ds:.6},
   who:["farm","The new harvester does in an hour what took the crew a day. The crew's moved on to the new paddocks out the back."],
   p:["Better machines, new paddocks and new know-how raise what the farm can produce with the same people. That raises potential output, so <b>long-run aggregate supply</b> (LRAS) shifts right. Lower costs shift SRAS right too.",
    "As incomes grow, spending grows, so AD moves right as well. The economy produces more without extra inflation. This is <b>long-run economic growth</b>, and it's how living standards rise over time."],
   see:"LRAS and SRAS shift right, and AD follows. Real GDP rises to the new, higher potential while the price level stays about the same.",
   q:["Which change shifts long-run aggregate supply to the right?",["Better technology, such as a faster harvester","A rise in household spending","A one-off rise in diesel prices","A rise in the cash rate"],0,"LRAS is potential output, set by real resources: workers, capital, land and technology. Spending and interest rates move AD, and a one-off cost change moves SRAS."]},

  {id:"link",slot:"farm-to-table",em:"consumer-choice",flow:1,live:["crate","menu"],art:[["mise-delivery","A grower carries a crate of produce to the kitchen door","Produce arriving at Mise's kitchen door"],["glow-stall","A farm stall stacked with produce","Glowstead's produce for sale"]],part:"Part 3 · Farm to table",h:"A bad season reaches the menu",g:{ss:-1},
   who:["blake","Glowstead's put the price of a crate up again after the dry. Our food cost is through the roof, so I'm lifting the pasta prices on Friday, even though bookings are down."],
   p:["The economy is connected. Glowstead's drought raised the cost of produce, and Mise buys that produce. Blake's costs went up, so he raises his prices to protect his margin, even though fewer people are eating out.",
    "When higher costs move along the supply chain, from farm to restaurant to diner, prices rise across the economy. This is <b>cost-push inflation</b>. Unlike the boom in Part 1, it comes with fewer jobs, not more."],
   see:"SRAS shifts left again: prices rise while real GDP falls. Compare Part 1, where AD moved and prices rose because spending rose.",
   q:["Blake raises prices because Glowstead's produce costs more, even though bookings are down. What kind of inflation is this?",["Cost-push inflation","Demand-pull inflation","Deflation","Disinflation"],0,"Rising input costs pushed prices up, not rising spending. That's cost-push inflation, and it comes with lower output."]},

  {id:"rba",slot:"cash-rate",em:"money-rba",fx:"steam",live:["menu","crew"],after:["mise-calm","A calm, half-full dining room in the evening","Mise after the boom cools"],art:[["mise-rush","A slammed kitchen, a plate dropped on the floor","Mise at full stretch in the boom"]],part:"Part 4 · Policy",h:"The RBA cools a boom",g:{ds:1.5},
   p:[`The Reserve Bank of Australia aims to keep consumer price inflation between 2 and 3 per cent, alongside full employment (${ext(SRC.rba,"RBA: about monetary policy")}). Its main tool is the cash rate, which flows through to loan and mortgage rates.`,
    "Here is the boom from Part 1 again. Tap the button to raise the cash rate. Dearer borrowing leaves households with less to spend after their mortgage repayments, and firms put off investment, so AD shifts back left."],
   act:["Raise the cash rate",{ds:.2},"AD shifts back left. The inflationary gap closes: prices settle and unemployment moves back towards its natural rate. The diners still come; Blake just stops adding shifts and raising prices."],
   see:"Monetary policy works on demand. A higher cash rate shifts AD left, a lower one shifts it right.",
   q:["Why does a higher cash rate reduce demand-pull inflation?",["Dearer borrowing cuts consumption and investment, so AD shifts left","It lowers firms' costs, so SRAS shifts right","It raises potential output, so LRAS shifts right","It makes everyone richer, so AD shifts right"],0,"Higher interest rates reduce C and I, the parts of AD that depend on borrowing. Less spending means less pressure on prices."]},

  {id:"dilemma",slot:"dilemma",em:"money-rba",fx:"dust",live:["crew","menu","crate"],art:[["glow-tractor","An old tractor in a dry farmyard","Glowstead in the dry"],["mise-quiet","A quiet dining room","Fewer diners at Mise"]],part:"Part 4 · Policy",h:"The hard case: a supply shock",g:{ss:-1.5},
   p:["Now the drought from Part 2 is pushing prices up and output down. If the RBA raises the cash rate to fight the inflation, AD shifts left as well.",
    "Tap the button and watch. Inflation comes back down, but output falls even further and unemployment rises more. With a supply shock, a central bank has to balance its two goals. It may look through a short shock, like one bad season, and watch whether higher prices start to feed into wages and expectations."],
   act:["Raise the cash rate anyway",{ss:-1.5,ds:-1},"The price level comes back down, but the recessionary gap grows: fewer diners at Mise and fewer hands at Glowstead. That's the trade-off a supply shock forces."],
   see:"With a demand shock, one move by the RBA helps both goals. With a supply shock, fighting inflation costs jobs.",
   q:["During a drought-driven supply shock, the RBA raises rates. What is the cost?",["Unemployment rises further as AD shifts left","Inflation rises even faster","Potential output falls for good","Nothing: rate rises only affect prices"],0,"Rate rises fight inflation by cutting spending. In a supply shock output is already falling, so cutting spending deepens the downturn. That's why a supply shock is a dilemma for a central bank."]},

  {id:"play",em:"fiscal-policy",live:["crew","menu","crate"],part:"Your turn",h:"Run the town's economy",g:{},play:1,
   p:["Mix the shocks and watch the graph. Each tap adds to what's already there. Try a drought and a boom together, then use the cash rate to steer back to potential."],
   see:"Read the graph two ways. Up or down tells you about inflation. Left or right of LRAS tells you about jobs."},

  {id:"end",em:"gdp",art:[["mise-great","Mise's staff laughing at the pass","Mise"],["glow-harvest","Crates of glowing produce at Glowstead","Glowstead"],["glow-homestead","The homestead at golden hour","Home"]],part:"Done",h:"What you saw",g:{},end:1}];

 /* the sandbox shocks: [id, label, change, what happens in the town] */
 const SHOCKS=[["boom","Bookings boom",{ds:.75},"Diners flock to Mise: AD shifts right. More jobs, higher prices."],
  ["slump","Bookings slump",{ds:-.75},"Households cut back on eating out: AD shifts left. Fewer shifts, prices ease."],
  ["dry","Drought",{ss:-.75},"Glowstead's costs jump: SRAS shifts left. Prices rise, output falls."],
  ["rain","Good rain",{ss:.75},"Cheaper produce: SRAS shifts right. More output at lower prices."],
  ["tech","New harvester",{lr:.5,ss:.5},"Potential output grows: LRAS and SRAS shift right."],
  ["up","Cash rate up",{ds:-.5},"Dearer loans: C and I fall, so AD shifts left."],
  ["down","Cash rate down",{ds:.5},"Cheaper loans: C and I rise, so AD shifts right."]];
 const LIM={ds:3,ss:3,lr:1.5};

 let H={},view=null,from="",cur={ds:0,ss:0,lr:0},sand={ds:0,ss:0,lr:0},acted=false,anim=0,sandMsg="",settled=false,ghost=null;
 const load=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}return o&&typeof o==="object"?{i:+o.i||0,ans:o.ans||{},from:o.from||""}:{i:0,ans:{},from:""}};
 let P=load();
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
 const full=g=>({ds:g.ds||0,ss:g.ss||0,lr:g.lr||0});
 const E=g=>{const Q=(8+g.ds+g.ss)/1.6;return{Q,P:9+g.ds-.8*Q}};
 const pIdx=v=>100+2*(v-5),yIdx=v=>100+4*(v-5);

 /* the AD/AS graph: g is now, gh is where the step started (drawn faint). mode 0 while it moves; 1 when it lands
    (arrows draw in, the moved curve glows, the new equilibrium pings); 2 the same arrows, still (after a resize) */
 function draw(fg,g,gh,mode=0){const sv=fg.querySelector("svg"),W=fg.clientWidth,Ht=fg.clientHeight;if(!W||!sv)return;
  const ml=50,mr=58,mt=28,mb=34,X=q=>ml+q/10*(W-ml-mr),Y=p=>mt+(10-p)/10*(Ht-mt-mb),e=E(g),Yp=5+g.lr,gap=e.Q-Yp;
  const L=(a,b,c,w,da,lab,cls)=>{const k=clip(a,b);if(!k)return"";const[q0,p0,q1,p1]=k;return`<line${cls?` class="${cls}"`:""} x1="${X(q0)}" y1="${Y(p0)}" x2="${X(q1)}" y2="${Y(p1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${da?' stroke-dasharray="6 6" stroke-opacity=".5"':""}/>`+(lab?`<text x="${X(q1)+6}" y="${Y(p1)+(b<0?-2:10)}" style="fill:${c}">${lab}</text>`:"")};
  let s=`<line class="ax" x1="${ml}" y1="${mt-10}" x2="${ml}" y2="${Ht-mb}"/><line class="ax" x1="${ml}" y1="${Ht-mb}" x2="${W-mr+30}" y2="${Ht-mb}"/><text x="${ml-4}" y="${mt-14}">Price level (inflation)</text><text x="${W-10}" y="${Ht-10}" text-anchor="end">Real GDP (jobs)</text>`;
  if(Math.abs(gap)>.04)s+=`<rect x="${Math.min(X(e.Q),X(Yp))}" y="${mt}" width="${Math.abs(X(e.Q)-X(Yp))}" height="${Ht-mb-mt}" fill="${gap<0?"var(--bad)":"var(--hi)"}" fill-opacity=".16"/>`;
  if(gh){if(Math.abs(gh.lr-g.lr)>.01)s+=`<line x1="${X(5+gh.lr)}" y1="${mt}" x2="${X(5+gh.lr)}" y2="${Ht-mb}" stroke="var(--mute)" stroke-width="2" stroke-dasharray="6 6" stroke-opacity=".5"/>`;
   if(Math.abs(gh.ds-g.ds)>.01)s+=L(9+gh.ds,-.8,"var(--mute)",2.5,1);if(Math.abs(gh.ss-g.ss)>.01)s+=L(1-gh.ss,.8,"var(--mute)",2.5,1)}
  s+=`<line x1="${X(Yp)}" y1="${mt}" x2="${X(Yp)}" y2="${Ht-mb}" stroke="var(--ink)" stroke-width="2.5"/><text x="${X(Yp)+6}" y="${mt+12}" class="ink">LRAS</text>`;
  const mv=k=>mode==1&&gh&&Math.abs(gh[k]-g[k])>.01?"tglow":"";
  s+=L(9+g.ds,-.8,"var(--blue)",3.5,0,"AD",mv("ds"))+L(1-g.ss,.8,"var(--sct)",3.5,0,"SRAS",mv("ss"));
  if(mode&&gh){const an=mode==1?" an":"",q=v=>Math.max(.2,Math.min(9.8,v)),ar=(x1,y,x2)=>Math.abs(x2-x1)>12?`<line class="tarr${an}" x1="${x1}" y1="${y}" x2="${x2+(x2>x1?-7:7)}" y2="${y}" marker-end="url(#tah)"/>`:"";
   s+=`<defs><marker id="tah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" style="fill:var(--gh)"/></marker></defs>`;
   if(Math.abs(gh.ds-g.ds)>.01)s+=ar(X(q((2+gh.ds)/.8)),Y(7),X(q((2+g.ds)/.8)));
   if(Math.abs(gh.ss-g.ss)>.01)s+=ar(X(q((5+gh.ss)/.8)),Y(6),X(q((5+g.ss)/.8)));
   if(Math.abs(gh.lr-g.lr)>.01)s+=ar(X(5+gh.lr),Y(8.6),X(5+g.lr))}
  s+=`<line x1="${ml}" y1="${Y(e.P)}" x2="${X(e.Q)}" y2="${Y(e.P)}" stroke="var(--mute)" stroke-dasharray="3 4"/><line x1="${X(e.Q)}" y1="${Y(e.P)}" x2="${X(e.Q)}" y2="${Ht-mb}" stroke="var(--mute)" stroke-dasharray="3 4"/><text x="${ml-6}" y="${Y(e.P)+4}" text-anchor="end" class="ink">${nf(pIdx(e.P),1)}</text><text x="${X(e.Q)}" y="${Ht-mb+16}" text-anchor="middle" class="ink">${nf(yIdx(e.Q),1)}</text>${mode==1&&gh&&(Math.abs(gh.ds-g.ds)>.01||Math.abs(gh.ss-g.ss)>.01||Math.abs(gh.lr-g.lr)>.01)?`<circle class="tping" cx="${X(e.Q)}" cy="${Y(e.P)}" r="9"/>`:""}<circle cx="${X(e.Q)}" cy="${Y(e.P)}" r="7" fill="var(--ink)" stroke="var(--surf)" stroke-width="3"/>`;
  if(Math.abs(gap)>.04&&Math.abs(X(e.Q)-X(Yp))>70)s+=`<text x="${(X(e.Q)+X(Yp))/2}" y="${Ht-mb-8}" text-anchor="middle" style="fill:${gap<0?"var(--bad)":"var(--ink)"}">${gap<0?"Recessionary gap":"Inflationary gap"}</text>`;
  sv.innerHTML=s}

 /* the readouts under the graph, and what that means at Mise and Glowstead (made-up game numbers) */
 function reads(g){const e=E(g),gap=e.Q-5-g.lr,pi=pIdx(e.P),yi=yIdx(e.Q),k=1+(e.Q-5)*.12,pk=1+(e.P-5)*.04;
  const un=gap<-.04?"Above its natural rate":gap>.04?"Below its natural rate":"At its natural rate",inf=pi>100.2?"Higher":pi<99.8?"Lower":"Normal";
  return`<div class="read"><div><span>Price level</span><b>${nf(pi,1)}</b></div><div><span>Real GDP</span><b>${nf(yi,1)}</b></div><div><span>Inflation pressure</span><b>${inf}</b></div><div><span>Unemployment</span><b>${un}</b></div></div>
  <div class="trow"><div class="tgame"><span>At Mise</span><p><b>${nf(Math.round(1000*k),0)}</b> diners a week</p><p><b>$${nf(70*pk,2)}</b> average bill</p><p><b>${Math.round(60*(1+(e.Q-5)*.18))}</b> casual shifts</p></div><div class="tgame"><span>At Glowstead</span><p><b>${nf(Math.round(400*k),0)}</b> crates a week</p><p><b>$${nf(18*(1-g.ss*.08),2)}</b> cost to grow a crate</p><p><b>${Math.round(12*(1+(e.Q-5)*.18))}</b> farm hands</p></div></div>
  <p class="mute small" style="margin-top:6px">Indexes start at 100. The game numbers are made up to show which way things move.</p>`}

 function slide(fg,a,b,gh,done){if(anim)cancelAnimationFrame(anim);anim=0;settled=false;
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches,set=(g,m=0)=>{cur=g;draw(fg,g,gh,m);const r=view.querySelector("#trd");if(r)r.innerHTML=reads(g);live(g)};
  const land=()=>{settled=true;flash(a,b);done&&done()};
  if(rm){set(b,2);land();return}
  const t0=performance.now(),dur=900,step=t=>{if(!fg.isConnected){anim=0;return}const k=Math.min(1,(t-t0)/dur),q=k<.5?2*k*k:1-(-2*k+2)**2/2;
   if(k<1){set({ds:a.ds+(b.ds-a.ds)*q,ss:a.ss+(b.ss-a.ss)*q,lr:a.lr+(b.lr-a.lr)*q});anim=requestAnimationFrame(step)}else{anim=0;set(b,1);land()}};anim=requestAnimationFrame(step)}

 const face=w=>w=="blake"?`<img class="tface" src="art/tour/blake.webp" alt="Blake" width="64" height="64" loading="lazy">`:`<img class="tface" src="art/tour/glowstead-farm.webp" alt="Glowstead" width="64" height="64" loading="lazy">`;
 const who=([w,line])=>`<div class="tsay">${face(w)}<div><span>${w=="blake"?"Blake, Mise":"Farm notes, Glowstead"}</span><p>“${line}”</p></div></div>`;
 const still=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
 const pic=(f,a,w,h,x="")=>`<img src="art/tour/${f}.webp" alt="${a}" width="${w}" height="${h}" loading="lazy" decoding="async"${x}>`;

 /* pictures: the games' own art, copied into art/tour/. The first is the step's big picture (with weather or candlelight
    drawn over it by CSS: fx-dust, fx-rain, fx-glow, fx-steam). A step with a slot also tries art/tour/new/<slot>.jpg,
    a picture still to come from ChatGPT (prompts in docs/tour-art.md); if that file exists, it replaces the big picture. */
 const hero=S=>{if(!S.art)return"";const[f,a,c]=S.art[0];
  return`<figure class="thero${S.fx?" fx-"+S.fx:""}" id="thero">${pic(f,a,720,405,S.slot?` data-slot="${S.slot}"`:"")}<i class="tfx" aria-hidden="true"></i><figcaption>${c}</figcaption></figure>`};
 const gallery=S=>{if(S.staff)return`<div class="tstaff">${S.staff.map(([f,a,c])=>`<figure>${pic("staff-"+f,a,192,192)}<figcaption>${c}</figcaption></figure>`).join("")}</div>`;
  const r=(S.art||[]).slice(1);if(!r.length)return"";
  return`<div class="tpics${r.length==1?" one":""}">${r.map(([f,a,c])=>`<figure>${pic(f,a,720,480)}<figcaption>${c}</figcaption></figure>`).join("")}</div>`};
 function slots(){view.querySelectorAll("img[data-slot]").forEach(im=>{const t=new Image(),src=`art/tour/new/${im.dataset.slot}.jpg`;t.onload=()=>{if(im.isConnected)im.src=src};t.onerror=()=>{};t.src=src})}
 /* crossfade a figure's picture to another file */
 function xfade(fg,f,a,cap){if(!fg)return;const old=fg.querySelector("img");if(!old||old.getAttribute("src")==`art/tour/${f}.webp`)return;
  const nw=old.cloneNode();nw.removeAttribute("data-slot");nw.src=`art/tour/${f}.webp`;nw.alt=a;nw.className="tin";old.after(nw);
  const c=fg.querySelector("figcaption");if(c&&cap)c.textContent=cap;
  const go=()=>{nw.classList.add("on");setTimeout(()=>{old.remove();nw.className=""},still()?0:700)};nw.decode?nw.decode().then(go,go):go()}

 /* "In the town now": the casuals on shift at Mise, its menu prices and Glowstead's crates. They follow the graph as it moves. */
 const CREW=["r-waiter-1","r-runner","waiter-2","r-bartender-2","waiter-3","r-waiter-2","waiter-1","waiter-4"];
 const DISH=[["margherita","Margherita",26],["seafood-linguine","Seafood linguine",38],["steak","Steak",46],["tiramisu","Tiramisu",16]];
 const CROP=[["prize","Prize Pumpkin"],["sparkbeet","Sparkbeet"],["embercorn","Ember Corn"],["wheat","Dust Wheat"]];
 const liveHTML=S=>{if(!S.live)return"";const L={
  crew:`<div class="tlv"><p class="tlh"><span>Mise's casuals on shift</span><b id="lv-crew"></b></p><div class="tcrew">${CREW.map(c=>`<i>${pic("crew-"+c,"",56,56)}</i>`).join("")}</div></div>`,
  menu:`<div class="tlv"><p class="tlh"><span>Mise's menu</span><b id="lv-menu"></b></p><div class="tdish">${DISH.map(([f,n])=>`<figure>${pic("dish-"+f,n,80,80)}<figcaption>${n}<b></b></figcaption></figure>`).join("")}</div></div>`,
  crate:`<div class="tlv"><p class="tlh"><span>Glowstead's crates</span><b id="lv-crate"></b></p><div class="tcrop">${CROP.map(([f,n])=>`<figure>${pic("crop-"+f,n,80,80)}<figcaption>${n}</figcaption></figure>`).join("")}</div></div>`};
  const flow=S.flow?`<div class="tflow" aria-hidden="true">${pic("glow-stall","",96,96)}<div class="tbelt">${CROP.map(([f])=>`<i>${pic("crop-"+f,"",40,40)}</i>`).join("")}</div>${pic("mise-pass","",96,96)}</div><p class="mute small tflowc">Farm to kitchen: every crate Mise buys carries Glowstead's costs with it.</p>`:"";
  return`<div class="tlive" id="tlive"><p class="tag">In the town now</p>${S.live.map(k=>L[k]).join("")}${flow}</div>`};
 const nums=g=>{const e=E(g);return{crew:Math.max(1,Math.min(8,Math.round(6+(e.Q-5)*2.2))),pk:1+(e.P-5)*.04,crates:Math.round(400*(1+(e.Q-5)*.12)),cost:18*(1-g.ss*.08)}};
 function live(g){const L=view&&view.querySelector("#tlive");if(!L)return;const n=nums(g);
  const c=L.querySelector("#lv-crew");if(c){c.textContent=`${n.crew} of 8`;L.querySelectorAll(".tcrew i").forEach((x,k)=>x.classList.toggle("off",k>=n.crew))}
  const m=L.querySelector("#lv-menu");if(m){const d=(n.pk-1)*100;m.textContent=Math.abs(d)<.05?"Prices normal":`Prices ${d>0?"up":"down"} ${nf(Math.abs(d),1)}%`;
   L.querySelectorAll(".tdish figcaption b").forEach((b,k)=>b.textContent=`$${nf(DISH[k][2]*n.pk,2)}`)}
  const r=L.querySelector("#lv-crate");if(r){r.textContent=`${nf(n.crates,0)} a week · $${nf(n.cost,2)} each`;
   const s=g.ss;L.querySelectorAll(".tcrop img").forEach(im=>{im.style.filter=`saturate(${(1+s*.22).toFixed(2)}) sepia(${Math.max(0,-s*.2).toFixed(2)}) brightness(${(1+s*.04).toFixed(2)})`;im.style.transform=`scale(${(1+s*.05).toFixed(3)}) rotate(${(s<0?s*3:0).toFixed(1)}deg)`})}}
 /* after a move: the numbers that changed flash green (up) or red (down) */
 function flash(a,b){const L=view&&view.querySelector("#tlive");if(!L||still())return;const x=nums(a),y=nums(b);
  const f=(id,d)=>{const el=L.querySelector(id);if(!el||Math.abs(d)<1e-3)return;el.classList.remove("fl-up","fl-dn");void el.offsetWidth;el.classList.add(d>0?"fl-up":"fl-dn")};
  f("#lv-crew",y.crew-x.crew);f("#lv-menu",y.pk-x.pk);f("#lv-crate",y.crates-x.crates);
  if(y.crew>x.crew)L.querySelectorAll(".tcrew i").forEach((i,k)=>{if(k>=x.crew&&k<y.crew){i.classList.remove("pop");void i.offsetWidth;i.classList.add("pop")}})}

 /* the sandbox's two pictures follow the economy it has made */
 const sandPics=g=>{const e=E(g),gap=e.Q-5-g.lr;
  return[gap>.3?["mise-busy","A full dining room","Mise: booked out","glow"]:gap<-.3?["mise-quiet","A nearly empty dining room","Mise: quiet tables",""]:["mise-calm","A calm dining room","Mise: a normal night",""],
   g.ss<-.4?["glow-dry","A dry red-dirt paddock","Glowstead: in the dry","dust"]:g.lr>=.5?["glow-harvester","A new harvester","Glowstead: new machines",""]:g.ss>.4?["glow-green","Green rows after rain","Glowstead: a good season","rain"]:["glow-yard","The farmyard","Glowstead: a normal week",""]]};
 function sandArt(){const[m,g]=sandPics(sand);[["#tpm",m],["#tpg",g]].forEach(([id,[f,a,c,fx]])=>{const fg=view.querySelector(id);if(!fg)return;xfade(fg,f,a,c);fg.className="thero small"+(fx?" fx-"+fx:"")})}

 /* a burst of paper confetti and a floating XP note on a right answer, a shake on a wrong one */
 function burst(el,n=26){if(still()||!el)return;const b=document.createElement("div");b.className="tburst";b.setAttribute("aria-hidden","true");
  const C=["var(--gh)","var(--econ)","var(--sct)","var(--blue)","var(--hi)"];
  for(let k=0;k<n;k++){const s=document.createElement("i"),a=Math.random()*Math.PI*2,d=60+Math.random()*110;
   s.style.cssText=`--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d*.7-50).toFixed(0)}px;--r:${(Math.random()*720-360).toFixed(0)}deg;--t:${(Math.random()*.2).toFixed(2)}s;background:${C[k%C.length]}`;b.appendChild(s)}
  el.appendChild(b);setTimeout(()=>b.remove(),1700)}
 function feel(ok,first){const box=view.querySelector(".tq");if(!box)return;box.classList.remove("ok","no");void box.offsetWidth;box.classList.add(ok?"ok":"no");
  if(ok)burst(box);if(first&&!still()){const x=document.createElement("span");x.className="txp";x.textContent=ok?"+10 XP":"+2 XP";box.appendChild(x);setTimeout(()=>x.remove(),1800)}}

 function screen(dir){const N=STEPS.length,i=Math.max(0,Math.min(N-1,P.i)),S=STEPS[i],gm=GAME[from];
  if(anim)cancelAnimationFrame(anim);anim=0;acted=false;settled=false;
  const back=gm?`<a class="back" href="${gm.url}">${H.ic("back")}${gm.n}</a>`:`<a class="back" href="#home">${H.ic("back")}Home</a>`;
  const head=`<div class="thead">${S.em?`<img class="tem" src="art/tour/em-${S.em}.webp" alt="" width="48" height="48">`:""}<div><p class="tag">${S.part}</p><h2>${S.h}</h2></div></div>`;
  let body="";
  if(S.end){const right=STEPS.filter(s=>s.q&&P.ans[s.id]===1).length,asked=STEPS.filter(s=>s.q).length;
   body=`<div class="tcard">${hero(S)}${head}<div class="tseal" id="tseal"><b>${right}<small>/${asked}</small></b><span>checks right first time</span></div>${gallery(S)}
    <table class="ttab"><thead><tr><th>Shock</th><th>Curve</th><th>Prices</th><th>Jobs</th></tr></thead><tbody>
    <tr><td>Boom in spending</td><td>AD right</td><td>Up</td><td>Up</td></tr><tr><td>Downturn</td><td>AD left</td><td>Down</td><td>Down</td></tr>
    <tr><td>Drought, fuel spike</td><td>SRAS left</td><td>Up</td><td>Down</td></tr><tr><td>Good season</td><td>SRAS right</td><td>Down</td><td>Up</td></tr>
    <tr><td>Better technology</td><td>LRAS right</td><td>Steady</td><td>Output grows</td></tr><tr><td>Cash rate up</td><td>AD left</td><td>Down</td><td>Down</td></tr></tbody></table>
    <ol class="five" style="margin-top:14px"><li>Demand shocks move prices and jobs the same way. Supply shocks move them opposite ways.</li><li>Demand-pull inflation comes from spending; cost-push inflation comes from costs.</li><li>Cyclical unemployment is the gap on the graph. Frictional and structural make the natural rate.</li><li>LRAS is potential output. Only real resources and technology move it.</li><li>The cash rate works on AD, so a supply shock leaves the RBA with a trade-off.</li></ol>
    <h3 class="mt">Keep going in Margin</h3><div class="list" style="margin-top:8px"><a class="row-l" href="#t-e8-notes" style="--c:var(--econ)"><span class="dot"></span><div><span>Week 8</span><b>Unemployment and inflation</b></div>${H.ic("go")}</a><a class="row-l" href="#t-e9-notes" style="--c:var(--econ)"><span class="dot"></span><div><span>Week 9</span><b>Aggregate demand and supply</b></div>${H.ic("go")}</a><a class="row-l" href="#t-e10-notes" style="--c:var(--econ)"><span class="dot"></span><div><span>Week 10</span><b>Fiscal and monetary policy</b></div>${H.ic("go")}</a></div>
    <h3 class="mt">Check the real economy</h3><p style="margin-top:8px">Look up Australia's latest figures yourself, then place the economy on the graph: ${ext(SRC.cpi,"ABS Consumer Price Index")} for inflation and ${ext(SRC.lf,"ABS Labour Force")} for unemployment. Is inflation inside the RBA's 2 to 3 per cent target?</p>
    <div class="tgo">${GAME.mise?`<a class="btn ghost" href="${GAME.mise.url}">Back to Mise</a>`:""}<a class="btn ghost" href="${GAME.glowstead.url}">Back to Glowstead</a><button class="btn sc" data-a="restart">Start the tour again</button></div></div>`}
  else{const intro=i==0&&gm?`<p class="tfrom">Welcome from ${gm.n}. When you're done, the back button takes you there.</p>`:"";
   const list=S.list?`<ul class="tlist">${S.list.map(([a,b,c])=>`<li><b>${a}:</b> ${b} <span>${c}</span></li>`).join("")}</ul>`:"";
   const play=S.play?`<div class="tgl shk tshk">${SHOCKS.map(([k,l])=>`<button class="chip" data-s="${k}">${l}</button>`).join("")}<button class="chip" data-s="reset">Reset</button></div><p class="tmsg" id="tmsg" aria-live="polite">${sandMsg||"Pick a shock."}</p>`:"";
   const top=S.play?(()=>{const[m,g]=sandPics(sand);return`<div class="tpics tmon">${[["tpm",m],["tpg",g]].map(([id,[f,a,c,fx]])=>`<figure class="thero small${fx?" fx-"+fx:""}" id="${id}">${pic(f,a,720,405)}<i class="tfx" aria-hidden="true"></i><figcaption>${c}</figcaption></figure>`).join("")}</div>`})():hero(S);
   body=`<div class="tcard">${top}${head}${intro}${S.who?who(S.who):""}${S.p.map(x=>`<p class="tp">${x}</p>`).join("")}${list}${gallery(S)}
    <div class="fig tall tfig"><svg role="img" aria-label="AD/AS graph: aggregate demand, short-run and long-run aggregate supply"></svg></div>${play}
    ${S.act?`<button class="btn sc full tactb" data-a="act" style="margin-top:12px">${S.act[0]}</button><p class="tmsg" id="tact" aria-live="polite"></p>`:""}
    ${liveHTML(S)}<div id="trd"></div><div class="tsee"><b>What the graph shows.</b> ${S.see}</div>
    ${S.q?`<div class="mis tq"><p class="tag">Check</p><div id="tq" style="margin-top:8px"></div></div>`:""}</div>`}
  view.innerHTML=`<div id="tourroot" class="${dir?"tin-"+dir:""}"><header class="cband plate pe pad">${H.WAVES||""}${back}<h1 class="th1">Macro tour</h1><p>Unemployment, inflation and AD/AS, told through Mise and Glowstead.</p></header>
   <div class="pad"><div class="mprog tprog" aria-hidden="true">${STEPS.map((_,k)=>`<i class="${k<i?"on":k==i?"cur":""}"></i>`).join("")}</div><p class="mute small" style="margin-top:8px">Step ${i+1} of ${N}</p>${body}
   <div class="tnav">${i>0?`<button class="btn ghost" data-a="prev">Back</button>`:"<span></span>"}${i<N-1?`<button class="btn sc" data-a="next">${i==0?"Start":"Next"}</button>`:""}</div>
   ${i==0?`<div class="tjump"><span class="mute small">Jump to</span>${[["Mise: demand",1],["Glowstead: supply",4],["Farm to table",7],["The RBA",8],["Your turn",10]].map(([l,k])=>`<button class="chip" data-j="${k}">${l}</button>`).join("")}</div>`:""}
   <p class="foot">Mise and Glowstead are games on this site. Their prices, wages and output are made up.</p></div></div>`;
  const root=view.querySelector("#tourroot");root.addEventListener("click",act);slots();
  if(S.end){const right=STEPS.filter(s=>s.q&&P.ans[s.id]===1).length,asked=STEPS.filter(s=>s.q).length;if(right/asked>=.7)setTimeout(()=>burst(view.querySelector("#tseal"),40),500)}
  else{const fg=view.querySelector(".tfig"),to=S.play?{...sand}:full(S.g),prev=S.play?{...sand}:cur;
   const prevGhost=i==0||S.play?null:{...prev};ghost=prevGhost;
   view.querySelector("#trd").innerHTML=reads(prev);live(prev);
   if(H.fig)H.fig(fg,()=>{if(!anim)draw(fg,cur,ghost,settled?2:0)});
   requestAnimationFrame(()=>slide(fg,prev,to,prevGhost));
   if(S.q&&H.quiz){const[q,o,a,x]=S.q,ord=o.map((t,k)=>[t,k]);for(let k=ord.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[ord[k],ord[j]]=[ord[j],ord[k]]}
    H.quiz(view.querySelector("#tq"),{q,o:ord.map(z=>z[0]),a:ord.findIndex(z=>z[1]===a),x},ok=>{const first=!(S.id in P.ans);if(first){P.ans[S.id]=ok?1:0;save();try{StudyXP.margin.answer(ok,"tour")}catch(e){}}feel(ok,first)})}}
}

 function go(i,dir){P.i=i;save();screen(dir);scrollTo(0,0)}
 function act(ev){const b=ev.target.closest("button");if(!b)return;const S=STEPS[P.i],fg=view.querySelector(".tfig");
  if(b.dataset.a=="next")go(P.i+1,"n");
  else if(b.dataset.a=="prev")go(P.i-1,"p");
  else if(b.dataset.a=="restart"){P={i:0,ans:{},from:P.from};cur={ds:0,ss:0,lr:0};sand={ds:0,ss:0,lr:0};sandMsg="";go(0,"p")}
  else if(b.dataset.j)go(+b.dataset.j,"n");
  else if(b.dataset.a=="act"&&S.act&&fg){const start={...cur},to=full(S.act[1]),m=view.querySelector("#tact"),h=view.querySelector("#thero");
   b.classList.remove("press");void b.offsetWidth;b.classList.add("press");
   if(acted){acted=false;b.textContent=S.act[0];m.textContent="";m.classList.remove("tpop");ghost=null;slide(fg,start,full(S.g),null);
    if(S.after&&h){xfade(h,...S.art[0]);h.classList.add("fx-"+S.fx)}return}
   acted=true;b.textContent="Undo";ghost=start;slide(fg,start,to,start,()=>{m.textContent=S.act[2];m.classList.remove("tpop");void m.offsetWidth;m.classList.add("tpop")});
   if(S.after&&h){xfade(h,...S.after);if(S.fx)h.classList.remove("fx-"+S.fx)}}
  else if(b.dataset.s&&fg){const k=b.dataset.s,m=view.querySelector("#tmsg"),start={...cur};
   b.classList.remove("press");void b.offsetWidth;b.classList.add("press");
   if(k=="reset"){sand={ds:0,ss:0,lr:0};sandMsg="Back to potential output: AD, SRAS and LRAS meet again."}
   else{const[, ,d,msg]=SHOCKS.find(x=>x[0]==k);for(const z in d)sand[z]=Math.max(-LIM[z],Math.min(LIM[z],Math.round((sand[z]+d[z])*100)/100));sandMsg=msg}
   m.textContent=sandMsg;ghost=start;slide(fg,start,{...sand},start);sandArt()}}

 function open(v,helpers,src){H=helpers||{};view=v;P=load();
  if(src&&GAME[src]){P.from=src;save()}from=GAME[src]?src:"";
  screen()}
 return{open,STEPS,SHOCKS,_E:E}})();
