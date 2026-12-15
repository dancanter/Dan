/* ===== Dan, 15 Dec: his January to March plan as a tab inside the app (his iPhone can't open newer artifact pages) ===== */
var PL_HTML=__PL_JSON__;
var PL_RO=null,PL_RSEL=null;
function dzPlan(){return PL_HTML;}
function plWeekAuto(){var t=today(),ws=mondayOf(t),o={},hn=0,i,d,r,map={delts:'sh',back:'back',chest:'chest',legs:'legs'};
  for(i=0;i<7;i++){d=addD(ws,i);if(d>t)break;r=S.days[d]||{};if(r.gym&&map[r.split])o[map[r.split]]=1;
    (r.runs||[]).forEach(function(x){if(x.k==='reps'&&!(x.laps&&x.laps.length)&&x.dm>0&&x.dm<=150&&(x.n||0)>0){o.sprs=1;return;}if(x.k==='reps'&&!(x.laps&&x.laps.length)&&x.dm>=200&&x.dm<=300){o.long=1;return;}var m=runMeta(x);if(m.empty)return;if(m.hard)hn++;else o.easy=1;});}
  if(hn>=1)o.hard=1;if(hn>=2)o.long=1;return o;}
function plAfter(){
  var $=function(s){return document.querySelector(s);};if(!$('#pl-glide'))return;
  var MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var fmt=function(d){return d.getDate()+' '+MON[d.getMonth()];};
  var addDays=function(d,n){var x=new Date(d);x.setDate(x.getDate()+n);return x;};
  var START=new Date(2027,0,4),X0=new Date(2026,11,21),X1=new Date(2027,3,26);
  var proj=function(w){return {mid:Math.max(123,126-0.35*w),lo:Math.max(122.4,125.6-0.5*w),hi:Math.max(123.6,126.5-0.25*w)};};
  var phaseOf=function(d){if(d<new Date(2026,11,25))return 'Camp';if(d<new Date(2026,11,30))return 'Rest (set on 24 Dec)';if(d<START)return 'Ramp';var w=(d-START)/6048e5;return 126-0.35*w>123?'Phase 1: Glide':'Phase 2: Hold';};
  var weeks=[];for(var w=0;w<=16;w++)weeks.push(w);
  $('#pl-ptab tbody').innerHTML=weeks.filter(function(w){return w%2===0;}).map(function(w){var d=addDays(START,w*7),p=proj(w);return '<tr><td>'+fmt(d)+'</td><td>'+esc(phaseOf(d))+'</td><td>'+p.mid.toFixed(1)+' lb</td><td>'+p.lo.toFixed(1)+'–'+p.hi.toFixed(1)+' lb</td></tr>';}).join('');
  var svg=$('#pl-glide'),tip=$('#pl-tip'),cw=$('#pl-cw');
  function draw(){
    var W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
    var L=40,R=12,T=14,B=30,y0=121.5,y1=127.5;
    var sx=function(d){return L+(d-X0)/(X1-X0)*(W-L-R);},sy=function(v){return T+(y1-v)/(y1-y0)*(H-T-B);};
    var s='',v,m;
    s+='<rect x="'+sx(new Date(2026,11,25))+'" y="'+T+'" width="'+(sx(START)-sx(new Date(2026,11,25)))+'" height="'+(H-T-B)+'" fill="#161b23"/>';
    s+='<rect x="'+L+'" y="'+sy(124)+'" width="'+(W-L-R)+'" height="'+(sy(122)-sy(124))+'" fill="#2b2415" opacity=".9"/>';
    for(v=122;v<=127;v++)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+sy(v)+'" y2="'+sy(v)+'" stroke="#232b36"/><text x="'+(L-8)+'" y="'+(sy(v)+4)+'" text-anchor="end">'+v+'</text>';
    for(m=0;m<4;m++){var dm=new Date(2027,m,1);s+='<text x="'+sx(dm)+'" y="'+(H-8)+'" text-anchor="middle">'+MON[m]+'</text>';}
    if(W>=520)s+='<text x="'+sx(new Date(2026,11,25))+'" y="'+(H-8)+'" text-anchor="end">25 Dec</text>';
    var pts=weeks.map(function(w){return [addDays(START,w*7),proj(w)];});
    var up=pts.map(function(q){return sx(q[0])+','+sy(q[1].hi);}).join(' '),dn=pts.slice().reverse().map(function(q){return sx(q[0])+','+sy(q[1].lo);}).join(' ');
    s+='<polygon points="'+up+' '+dn+'" fill="#7cc4d6" opacity=".14"/>';
    s+='<polyline points="'+pts.map(function(q){return sx(q[0])+','+sy(q[1].mid);}).join(' ')+'" fill="none" stroke="#7cc4d6" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>';
    var dh=addDays(START,Math.round((126-123)/0.35*7)),narrow=W<520;
    s+='<circle cx="'+sx(dh)+'" cy="'+sy(123)+'" r="5" fill="#7cc4d6" stroke="#10141a" stroke-width="2"/><circle cx="'+sx(START)+'" cy="'+sy(126)+'" r="5" fill="#cfab66" stroke="#10141a" stroke-width="2"/>';
    s+='<text class="lbl" x="'+(sx(START)+9)+'" y="'+(sy(126)-10)+'">Glide starts · 4 Jan</text>';
    s+='<text class="lbl" x="'+sx(dh)+'" y="'+(sy(123)-14)+'" text-anchor="'+(narrow?'middle':'start')+'">'+(narrow?'Hold · early Mar':'In the zone, Hold starts · about early March')+'</text>';
    s+='<text x="'+(W-R-6)+'" y="'+(sy(122)-6)+'" text-anchor="end" style="fill:#cfab66">goal zone 122–124</text>';
    s+='<line class="xh" y1="'+T+'" y2="'+(H-B)+'" stroke="#b9c0ca" opacity="0"/><circle class="xd" r="5" fill="#7cc4d6" stroke="#10141a" stroke-width="2" opacity="0"/><rect class="hit" x="'+L+'" y="0" width="'+(W-L-R)+'" height="'+H+'" fill="transparent"/>';
    svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.innerHTML=s;
    var hit=svg.querySelector('.hit'),xh=svg.querySelector('.xh'),xd=svg.querySelector('.xd');
    var hide=function(){tip.style.opacity=0;xh.setAttribute('opacity','0');xd.setAttribute('opacity','0');};
    var move=function(e){var r=svg.getBoundingClientRect(),x=e.clientX-r.left,w=Math.round(((x-L)/(W-L-R)*(X1-X0)+(+X0)-START)/6048e5);if(w<0||w>16){hide();return;}
      var d=addDays(START,w*7),p=proj(w),cx=sx(d);xh.setAttribute('x1',cx);xh.setAttribute('x2',cx);xh.setAttribute('opacity','.5');xd.setAttribute('cx',cx);xd.setAttribute('cy',sy(p.mid));xd.setAttribute('opacity','1');
      tip.innerHTML='<b>Week of '+fmt(d)+'</b><br>'+esc(phaseOf(d))+'<br>about <b>'+p.mid.toFixed(1)+' lb</b> · range '+p.lo.toFixed(1)+'–'+p.hi.toFixed(1);
      var cr=cw.getBoundingClientRect(),tx=r.left-cr.left+cx,tw=tip.offsetWidth;tip.style.left=Math.max(8,Math.min(cr.width-tw-8,tx-tw/2))+'px';tip.style.top=(r.top-cr.top+sy(p.mid)-tip.offsetHeight-14)+'px';tip.style.opacity=1;};
    hit.addEventListener('pointermove',move);hit.addEventListener('pointerdown',move);hit.addEventListener('pointerleave',hide);}
  if(PL_RO)PL_RO.disconnect();PL_RO=new ResizeObserver(draw);PL_RO.observe(svg);
  /* the ladder: ticks come from his logs this week, plus his own taps */
  var LAD=[['hard','Hard run','the rotating session: 1 km, 800 m or 400 m reps',1],['sprs','Short sprints','6–8 × 80–100 m, full recovery',1],['sh','Shoulders + forearms','overhead press, lateral raises',1],['back','Back + biceps','pull-ups, rows, pulldowns',1],['chest','Chest + triceps','incline first',1],['legs','Legs','the day after the hard run, never the day before sprints',1],['long','200–300 m sprints or a 2nd hard run','counts as a hard effort',0],['fifth','5th session: side delts + arms','green days only',0],['easy','Easy run or walk','25–35 min, conversational',0]];
  var key=LS+'.plad.'+mondayOf(today()),man={};try{man=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch(e){man={};}
  var auto=plWeekAuto(),isDone=function(k){return !!(auto[k]||man[k]);};
  function renderL(){
    $('#pl-ladder').innerHTML=LAD.map(function(x,i){var k=x[0],dn=isDone(k);return '<li class="'+(dn?'done':'')+(auto[k]?' auto':'')+'"><button type="button" id="pl-lad-'+k+'" data-plk="'+k+'" aria-pressed="'+(dn?'true':'false')+'" aria-label="'+esc(x[1])+': '+(dn?'done':'not done')+'">'+(dn?'✓':(i+1))+'</button><span class="nm">'+esc(x[1])+'<span class="sub">'+esc(x[2])+'</span></span><span class="tag '+(x[3]?'m':'b')+'">'+(x[3]?'Must':'Bonus')+'</span></li>';}).join('');
    var mc=LAD.filter(function(x){return x[3]&&isDone(x[0]);}).length,bc=LAD.filter(function(x){return !x[3]&&isDone(x[0]);}).length;
    $('#pl-pbar').style.width=(mc/6*100)+'%';$('#pl-pnum').textContent=mc+' of 6 must-dos done'+(bc?' · '+bc+' bonus':'')+(mc===6?' · the week is complete':'');}
  $('#pl-ladder').addEventListener('click',function(e){var b=e.target.closest('button[data-plk]');if(!b)return;var k=b.dataset.plk;
    if(auto[k]){dzToast('Ticked from your logs this week');return;}man[k]=!man[k];if(!man[k])delete man[k];try{localStorage.setItem(key,JSON.stringify(man));}catch(er){}renderL();renderR();var nb=document.getElementById('pl-lad-'+k);if(nb)nb.focus();});
  $('#pl-clr').addEventListener('click',function(){man={};try{localStorage.setItem(key,'{}');}catch(er){}renderL();renderR();});
  $('#pl-clr').textContent='Clear my own ticks';
  renderL();
  function renderR(){
    document.querySelectorAll('#pl-rd button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.r===PL_RSEL?'true':'false');});
    if(!PL_RSEL)return;var n=LAD.filter(function(x){return !isDone(x[0]);})[0],o=$('#pl-rdOut');
    if(PL_RSEL==='g')o.innerHTML=n?'<b>Go for the top of the ladder: '+esc(n[1])+'.</b> '+(n[0]==='legs'?'Check it isn\'t the day before sprints or a hard effort.':(n[0]==='hard'||n[0]==='long')?'Check it\'s 48 h since your last hard effort and you didn\'t do legs yesterday.':n[0]==='sprs'?'Full warm-up first, and not the day after legs.':''):'<b>Everything is ticked off.</b> Enjoy the day, or take a walk.';
    else if(PL_RSEL==='a'){var up=LAD.filter(function(x){return !isDone(x[0])&&['sh','back','chest','fifth','easy'].indexOf(x[0])>=0;})[0];o.innerHTML=up?'<b>Keep it moderate: '+esc(up[1])+'.</b> No hard running and no legs today. Stop 2–3 reps short of failure.':'<b>Easy day:</b> a walk and early to bed.';}
    else o.innerHTML='<b>Rest.</b> No training today. Eat your full calories, get daylight, and be in bed early with the phone out. Red twice this week? That\'s the sign to think about a deload.';}
  $('#pl-rd').addEventListener('click',function(e){var b=e.target.closest('button[data-r]');if(!b)return;PL_RSEL=b.dataset.r;renderR();});
  renderR();
  var G=[['400 m','57 s','sub-55 s',57,55],['Mile','4:53','sub-4:50',293,290],['5 km','17:17','sub-16:50',1037,1010]];
  $('#pl-goals').innerHTML=G.map(function(g){return '<div class="goal"><span class="k">'+esc(g[0])+'</span><span class="big">'+esc(g[2])+'</span><span class="k">Best '+esc(g[1])+' · '+Math.round(g[3]-g[4])+' s to go</span></div>';}).join('');
  document.querySelectorAll('.pljump button').forEach(function(b){b.addEventListener('click',function(){var el=document.getElementById('pl-'+b.dataset.plgo);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});});});
}
