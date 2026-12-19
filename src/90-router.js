/* ---------- router ---------- */
function route(){let h=(location.hash||'#home').slice(1);if(h==='field'||h.startsWith('field-')||h==='glossary')h='tools';let v=h,sub='';
 if(h.startsWith('mod-')){v='path';sub=h.slice(4)}else if(h.startsWith('tool-')){v='tools';sub=h.slice(5)}else if(h.startsWith('case-')){v='cases';sub=h.slice(5)}else if(h.startsWith('track-')){v='tracks';sub=h.slice(6)}else if(h.startsWith('work-')){v='work';sub=h.slice(5)}
 if(sub&&v==='tools'&&T[sub]&&T[sub].go){v=T[sub].go==='field'?'tools':T[sub].go;sub=''}
 if(!['home','path','tools','cases','notes','tracks','exam','work'].includes(v))v='home';
 $$('.view').forEach(s=>s.hidden=s.id!=='v-'+v);$$('.nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===v||((v==='exam'||v==='work')&&a.dataset.r==='path')));
 ({home:renderHome,path:renderPath,tools:renderTools,cases:renderCases,notes:renderNotes,tracks:renderTracks,exam:renderExam,work:renderWork})[v](sub);if(v!=='tools'&&v!=='work')curTask=null;if(v!=='tools')backCase=null;
 updHeader();window.scrollTo(0,0);reveal();const lg=$('.brand svg');if(lg){lg.classList.remove('scan');void lg.getBoundingClientRect();lg.classList.add('scan')}}
addEventListener('hashchange',route);route();
