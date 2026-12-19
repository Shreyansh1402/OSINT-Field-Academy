/* ---------- views ---------- */
function renderHome(){const n=MODS.filter(m=>S.mods[m.id]).length;
 const next=MODS.find(m=>!S.mods[m.id]);const c=$('#cont');if(next){c.href='#mod-'+next.id;c.textContent=n?`Continue: ${next.t}`:'Start level 1'}else{c.href='#cases';c.textContent='All lessons done: work the cases'}
 const lv=LEVELS.map(l=>l.mods.filter(m=>S.mods[m.id]).length);const cc=casesClosed(),tc=Object.keys(S.tracks||{}).length;
 const st=[...LEVELS.map((l,i)=>({t:l.n.replace(' · ',': ')+' · '+l.t,d:lv[i],n:l.mods.length,u:'lessons',body:l.mods.map(m=>`<a class="btn st" href="#mod-${m.id}">${S.mods[m.id]?'✓ ':''}${esc(m.t)}</a>`).join('')})),
  {t:'Case files',d:cc,n:CASES.length,u:'cases closed',body:CASES.map(c=>`<a class="btn st" href="#case-${c.id}">${Object.keys((S.cz||{})[c.id]||{}).length===c.qs.length?'✓ ':''}${esc(c.t)}</a>`).join('')},
  {t:'Fields: apply it to your line of work',d:tc,n:TRACKS.length,u:'fields checked',body:TRACKS.map(k=>`<a class="btn st" href="#track-${k.id}">${(S.tracks||{})[k.id]?'✓ ':''}${esc(k.t)}</a>`).join('')},
  {t:'Final assessment',d:(S.exam||{}).pass?1:0,n:1,u:'passed',body:`<a class="btn st" href="#exam">Take the assessment (${EXAM.length} questions)</a>`}];
 const cur=st.findIndex(x=>x.d<x.n);
 $('#flow').innerHTML=st.map((x,i)=>`<details class="fl ${x.d>=x.n?'done':i===cur?'cur':''}" ${i===cur?'open':''} style="animation-delay:${i*60}ms"><summary><i>${x.d>=x.n?'✓':i+1}</i><span><b>${esc(x.t)}</b><small>${x.d}/${x.n} ${x.u}${i===cur?' · you are here':''}</small><span class="meter"><i style="width:${x.d/x.n*100}%"></i></span></span></summary><div class="tags">${x.body}</div></details>`).join('');
 countUp($('#s-mod'),n,'/'+MODS.length);countUp($('#s-case'),casesClosed(),'/'+CASES.length);countUp($('#s-xp'),xp(),'');
 drawMap();renderDay()}

function renderPath(id){const m=MODS.find(x=>x.id===id)||MODS.find(x=>!S.mods[x.id])||MODS[0];
 $('#pathside').innerHTML=`<label class="jl" for="pj">Lesson</label><select class="jump" id="pj">${LEVELS.map(l=>`<optgroup label="${l.n} · ${l.t}">${l.mods.map(x=>`<option value="mod-${x.id}" ${x.id===m.id?'selected':''}>${S.mods[x.id]?'✓ ':''}${esc(x.t)}</option>`).join('')}</optgroup>`).join('')}<option value="exam">Final assessment</option></select>`+LEVELS.map(l=>`<h4>${l.n} · ${l.t}</h4>`+l.mods.map(x=>`<a href="#mod-${x.id}" class="${x.id===m.id?'on':''}"><span>${x.t}</span><span class="ck">${S.mods[x.id]?'✓':''}</span></a>`).join('')).join('')+`<h4>Finish</h4><a href="#exam"><span>Final assessment</span><span class="ck">${(S.exam||{}).pass?'✓':''}</span></a>`;
 $('#pj').onchange=e=>{location.hash=e.target.value};
 const lv=LEVELS[m.li],idx=MODS.indexOf(m),nx=MODS[idx+1],d=m.drill,X=EXM[m.id],H=TH[m.id],W=WB[m.id];const wd=(((S.wb||{})[m.id]||{}).d||[]).filter(Boolean).length;
 const cards=[['The idea',`<p class="big2">${esc(X[0])}</p>`],['How it works',`${vis(H.v)}<p class="vcap">${esc(H.c)}</p>`],['Remember',`<ul class="kp">${H.k.map((k,i)=>`<li style="--i:${i}">${esc(k)}</li>`).join('')}</ul>`],['Common mistake',`<div class="mis"><p class="bad" style="--i:0"><b>The mistake</b>${esc(H.m[0])}</p><p class="good" style="--i:1"><b>Do this instead</b>${esc(H.m[1])}</p></div>`]];
 const cli=(CLI[m.id]||(m.id==='dns'?CLI.dns:null)||[]).map(cmd).join('');
 $('#pathmain').innerHTML=`<div class="panel"><div class="lvl">${lv.n} · ${lv.t} · about ${m.min} min</div><h2>${m.t}</h2>
  <div class="stp"><span class="hl" style="margin:0;align-self:center">This lesson:</span><button data-go="th">1 Theory</button><button data-go="ex-h">2 Example</button><button data-go="pc">3 Workbook</button><button data-go="dr">4 Drill</button></div>
  <h3 style="margin-top:14px">Theory in four cards</h3>
  <div class="thw"><div class="th" id="th" tabindex="0" aria-label="Theory cards. Use the arrow keys to move.">${cards.map((c,i)=>`<section class="thc${i?'':' on'}" data-i="${i}"><div class="thl">${i+1} of ${cards.length} · ${c[0]}</div>${c[1]}</section>`).join('')}</div>
   <div class="thn"><button id="th-p" disabled>← Back</button><div class="thd">${cards.map((c,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div><button class="p" id="th-n">Next →</button></div></div>
  <details class="gd"><summary>Read the theory as a one-page note</summary><p>${m.brief}</p><ul>${H.k.map(k=>`<li>${esc(k)}</li>`).join('')}</ul><p><b>Common mistake:</b> ${esc(H.m[0])} <b>Instead:</b> ${esc(H.m[1])}</p>${cli?`<p><b>Commands for your own computer</b></p>${cli}`:''}</details>
  <h3 style="margin-top:22px" id="ex-h">Example</h3><div class="wex">${X[1].map(r=>`<div><span>${esc(r[0])}</span><p>${esc(r[1])}</p></div>`).join('')}</div>
  <h3 style="margin-top:22px">Practice: this lesson's workbook</h3>
  <div class="pcard" id="pc"><div class="lvl">The problem</div><b>${esc(W.t)}</b><p>${esc(W.s)}</p><p><b>Your job:</b> ${esc(W.j)}</p><div class="row" style="align-items:center"><a class="btn p" href="#work-${m.id}">Open the workbook</a><span class="tag" style="flex:0 0 auto">${wd}/${W.p.length} parts done</span></div></div>
  <div class="drill" id="dr"><b>Drill</b><p style="margin:.3em 0 0">${esc(d.q)}</p>${d.type==='mc'?`<div class="opts">${shuf(d.opts.length).map(i=>`<button data-i="${i}">${esc(d.opts[i])}</button>`).join('')}</div>`:`<div class="row" style="margin-top:8px"><div><input id="dr-i" placeholder="${esc(d.ph||'Your answer')}" autocomplete="off" aria-label="Your answer"></div><button class="p" id="dr-go">Check</button></div>`}<div class="fb" id="dr-fb">${S.mods[m.id]?'<span class="ok">✓ Solved. '+esc(d.exp)+'</span>':''}</div><button class="st" id="dr-show" style="margin-top:8px">Stuck? Show the answer</button></div>
  <div class="row" style="margin-top:18px;justify-content:space-between">${idx>0?`<a class="btn" href="#mod-${MODS[idx-1].id}">← ${esc(MODS[idx-1].t)}</a>`:'<span></span>'}${nx?`<a class="btn" href="#mod-${nx.id}">${esc(nx.t)} →</a>`:'<a class="btn p" href="#cases">Go to case files →</a>'}</div></div>`;
 const act=$('#pathside a.on');if(act&&innerWidth>860)act.scrollIntoView({block:'nearest'});
 $$('.stp [data-go]').forEach(b=>b.onclick=()=>$('#'+b.dataset.go).scrollIntoView({behavior:calm?'auto':'smooth',block:'center'}));
 const th=$('#th'),tc=$$('#th .thc'),dots=$$('.thd i');let cur=0;
 const show=i=>{if(i===cur)return;cur=i;tc.forEach((c,k)=>c.classList.toggle('on',k===i));dots.forEach((c,k)=>c.classList.toggle('on',k===i));$('#th-p').disabled=i===0;$('#th-n').textContent=i===tc.length-1?'See the example ↓':'Next →'};
 const goTo=i=>th.scrollTo({left:i*th.clientWidth,behavior:calm?'auto':'smooth'});
 th.addEventListener('scroll',()=>{const i=Math.round(th.scrollLeft/(th.clientWidth||1));show(Math.max(0,Math.min(tc.length-1,i)))});
 $('#th-n').onclick=()=>{if(cur===tc.length-1)$('#ex-h').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'});else goTo(cur+1)};$('#th-p').onclick=()=>goTo(cur-1);
 th.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();goTo(Math.min(tc.length-1,cur+1))}if(e.key==='ArrowLeft'){e.preventDefault();goTo(Math.max(0,cur-1))}});
 const ok=()=>{if(!S.mods[m.id]){S.mods[m.id]=Date.now();save();toast('+50 XP');burst($('#dr-fb'))}$('#dr-fb').innerHTML=`<span class="fb ok">✓ Correct. ${esc(d.exp)}</span>`;updHeader();$$('#pathside a.on .ck').forEach(e=>e.textContent='✓')};
 $('#dr-show').onclick=()=>{$('#dr-fb').innerHTML=`<div class="how"><b>Answer:</b> ${d.type==='mc'?esc(d.opts[d.right])+'. ':''}${esc(d.exp)}</div>`};
 if(d.type==='mc')$$('.drill .opts button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===d.right){b.classList.add('right');ok()}else{b.classList.add('wrong');$('#dr-fb').innerHTML='<span class="fb no">Not quite. Try another option, or press Show the answer.</span>'}});
 else{const chk=()=>{if(d.check($('#dr-i').value))ok();else $('#dr-fb').innerHTML='<span class="fb no">Not yet. Look at the example above, check the format, or press Show the answer.</span>'};$('#dr-go').onclick=chk;$('#dr-i').addEventListener('keydown',e=>{if(e.key==='Enter')chk()})}}

/* ---------- workbook: the practice notebook that belongs to one lesson ---------- */
let curTask=null;
const wbDone=id=>{const w=(S.wb||{})[id];return !!(w&&WB[id]&&WB[id].p.every((_,i)=>w.d[i]))};
function renderWork(id){const m=MODS.find(x=>x.id===id);if(!m){renderPath('');$$('.view').forEach(s=>s.hidden=s.id!=='v-path');return}const W=WB[m.id];const all=S.wb||(S.wb={});const st=all[m.id]||(all[m.id]={n:[],d:[]});
 $('#workmain').innerHTML=`<a href="#mod-${m.id}">← Back to the lesson: ${esc(m.t)}</a><div class="lvl" style="margin-top:12px">Workbook · ${LEVELS[m.li].n} · ${esc(m.t)}</div><h1>${esc(W.t)}</h1>
  <div class="ps"><div><span>The situation</span><p>${esc(W.s)}</p></div><div><span>Your job</span><p>${esc(W.j)}</p></div><div><span>How to work</span><p>Do the ${W.p.length} parts in order. Write your own answer first, then compare it with a good one.</p></div></div>
  ${W.p.map((p,i)=>`<section class="wp${st.d[i]?' done':''}" data-i="${i}"><div class="pt"><i>${i+1}</i><div><small>Part ${i+1} of ${W.p.length}</small><h3>${esc(p.t)}</h3></div></div><p class="wd">${esc(p.d)}</p>
   ${p.tool?`<a class="btn p" href="#tool-${p.tool}" data-task="${i}">Open ${TOOLS.find(t=>t.id===p.tool).n} for this part</a>`:p.link?`<a class="btn p" href="${p.link}">${p.link==='#notes'?'Open the Notebook':'Open the Toolkit'}</a>`:''}
   <label for="wn-${i}">Your answer</label><textarea id="wn-${i}" class="ta" data-n="${i}" placeholder="Write what you found or decided">${esc(st.n[i]||'')}</textarea>
   <div class="row" style="margin-top:8px;align-items:center"><button class="st" data-show="${i}">Compare with a good answer</button><label class="chk" style="flex:0 0 auto;margin:0"><input type="checkbox" data-done="${i}" ${st.d[i]?'checked':''}>This part is done</label></div><div id="wa-${i}"></div></section>`).join('')}
  <div id="wk-end"></div>`;
 const end=()=>{const n=st.d.filter(Boolean).length;$('#wk-end').innerHTML=n>=W.p.length?`<div class="note" style="margin-top:16px"><b>Workbook finished.</b> Go back to the lesson and take the drill. <a class="btn st" href="#mod-${m.id}">Back to the lesson</a></div>`:`<p class="hl" style="margin-top:14px">${n} of ${W.p.length} parts done.</p>`};end();
 const box=$('#workmain');
 box.oninput=e=>{const t=e.target.closest('[data-n]');if(t){st.n[+t.dataset.n]=t.value;save()}};
 box.onchange=e=>{const c=e.target.closest('[data-done]');if(c){const was=wbDone(m.id);st.d[+c.dataset.done]=c.checked;save();c.closest('.wp').classList.toggle('done',c.checked);if(!was&&wbDone(m.id)){toast('+20 XP');updHeader();burst(c)}end()}};
 box.onclick=e=>{const s=e.target.closest('[data-show]');if(s){$('#wa-'+s.dataset.show).innerHTML=`<div class="how"><b>A good answer:</b> ${esc(W.p[+s.dataset.show].a)}</div>`;return}
  const t=e.target.closest('[data-task]');if(t)curTask={mod:m.id,part:+t.dataset.task,fresh:true}}}

function renderTools(id){const t=TOOLS.find(x=>x.id===id);const gs=[...new Set(TOOLS.map(x=>x.g))];
 $('#toolside').innerHTML=`<label class="jl" for="tj">Tool</label><select class="jump" id="tj"><option value="tools">All tools</option>${gs.map(g=>`<optgroup label="${g}">${TOOLS.filter(x=>x.g===g).map(x=>`<option value="tool-${x.id}" ${t&&x.id===t.id?'selected':''}>${x.n}</option>`).join('')}</optgroup>`).join('')}</select><a href="#tools" class="${t?'':'on'}">← All tools</a>`+gs.map(g=>`<h4>${g}</h4>`+TOOLS.filter(x=>x.g===g).map(x=>`<a href="#tool-${x.id}" class="${t&&x.id===t.id?'on':''}">${x.n}</a>`).join('')).join('');
 $('#tj').onchange=e=>{location.hash=e.target.value};
 $('#v-tools .split').classList.toggle('full',!t);
 if(!t){renderCatalog();return}
 $('#toolmain').innerHTML=`<div class="lvl">${t.g}</div><h2>${t.n}</h2><div class="howto"><p><b>When to use it:</b> ${esc(TIP[t.id][0])}</p><p><b>Why:</b> ${esc(TW[t.id])}</p><p><b>How:</b></p><ol>${TIP[t.id][1].map(x=>`<li>${esc(x)}</li>`).join('')}</ol><button class="p" id="tx-go">Try the example</button><div class="how" id="tx-r" hidden><b>What you are seeing:</b> ${esc(TIP[t.id][2])}</div></div>${T[t.id].html()}`;T[t.id].init();$('#tx-go').onclick=()=>{TEX[t.id]();$('#tx-r').hidden=false};
 if(pendingClue){if(pendingClue[0]===t.id&&PRE[t.id])PRE[t.id](pendingClue[1]);pendingClue=null}
 if(curTask){const W=WB[curTask.mod],p=W&&W.p[curTask.part];if(p&&p.tool===t.id){$('#toolmain').insertAdjacentHTML('afterbegin',`<div class="taskb"><div class="lvl">Your task · ${esc(W.t)} · part ${curTask.part+1} of ${W.p.length}</div><p><b>${esc(p.t)}.</b> ${esc(p.d)}</p><a class="btn st" href="#work-${curTask.mod}">← Back to the workbook</a></div>`);
   if(p.ex){TEX[t.id]();$('#tx-r').hidden=false}if(p.pre){const ks=Object.keys(p.pre);ks.forEach(k=>{const e=$('#'+k);if(e)e.value=p.pre[k]});ks.forEach(k=>{const e=$('#'+k);if(e){e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}})}if(p.click){const bt=$(p.click[0]==='['?'#toolmain '+p.click:'#'+p.click);if(bt)bt.click()}}else curTask=null}
 if(backCase&&!curTask){const bc=CASES.find(x=>x.id===backCase);if(bc)$('#toolmain').insertAdjacentHTML('afterbegin',`<div class="taskb"><div class="lvl">Case file · ${esc(bc.t)}</div><p>Use this tool on the evidence, then go back and type your answer.</p><a class="btn st" href="#case-${bc.id}">← Back to the case</a></div>`)}
 const ta=$('#toolside a.on');if(ta&&innerWidth>860)ta.scrollIntoView({block:'nearest'});
 if(t.id==='ip'&&pendingIP){$('#ip-i').value=pendingIP;$('#ip-i').dispatchEvent(new Event('input'));pendingIP=''}
 if(t.id==='headers'&&pendingH){$('#hd-i').value=PHISH_HEADERS;$('#hd-go').click();pendingH=false}}
let pendingH=false;

