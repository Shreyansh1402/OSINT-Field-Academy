/* ---------- state helpers ---------- */
const xp=()=>Object.keys(S.tracks||{}).length*50+Object.keys(S.mods).filter(k=>MODS.some(m=>m.id===k)).length*50+Object.values(S.cz||{}).reduce((a,c)=>a+Object.keys(c).length*40,0)+((S.exam||{}).pass?300:0)+Object.keys(S.wb||{}).filter(k=>wbDone(k)).length*20;
const casesClosed=()=>CASES.filter(c=>Object.keys((S.cz||{})[c.id]||{}).length===c.qs.length).length;
const RANKS=[[0,'Recruit'],[600,'Analyst'],[1500,'Investigator'],[2800,'Senior Investigator'],[4500,'OSINT Lead'],[7000,'Principal Investigator'],[9500,'Head of Intelligence']];
const rank=()=>RANKS.filter(r=>xp()>=r[0]).pop()[1];
function updHeader(){const x=xp();const i=RANKS.filter(r=>x>=r[0]).length-1,nx=RANKS[i+1];$('#rank').innerHTML=`<b>${rank()}</b> · ${x} XP`;$('#rank').title=nx?`${nx[0]-x} XP to ${nx[1]}`:'Top rank reached';const b=$('#xpb');if(b)b.style.width=(nx?Math.min(100,(x-RANKS[i][0])/(nx[0]-RANKS[i][0])*100):100)+'%'}

