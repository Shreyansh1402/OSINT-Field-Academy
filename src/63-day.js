/* ---------- overview: what you gain ---------- */
const WHY=[
 ['<rect x="6" y="10" width="36" height="28" rx="4"/><circle cx="17" cy="20" r="3.5"/><path d="M8 34l10-9 7 6 6-5 10 9"/><circle cx="38" cy="36" r="9" class="wf"/><path d="M33.5 36l3 3 6-6" class="wt"/>','Never be fooled by a fake again','Tell a real photo or story from a fake in minutes, and show other people the proof.'],
 ['<path d="M24 5l16 6v12c0 10-7 17-16 20C15 40 8 33 8 23V11z"/><path d="M17 24l5 5 9-10" class="wm"/>','Protect your money and your family','Spot scam sellers, fake websites and fraud calls before they cost you anything.'],
 ['<circle cx="20" cy="16" r="7"/><path d="M7 38c1-8 6-12 13-12 3 0 5 .6 7 1.7"/><circle cx="34" cy="33" r="7" class="wf"/><path d="M39 38l5 5" class="wm"/>','See what other people miss','Find out who is really behind a website, a company or an account.'],
 ['<path d="M6 40h9v-8h9v-8h9v-8h9"/><path d="M34 8h8v8" class="wm"/><path d="M42 8L30 20" class="wm"/>','Open the door to a new career','Newsrooms, banks, security teams and research firms hire people who can do this.']];
function renderDay(){const el=$('#day');if(!el||el.firstChild)return;
 el.innerHTML=`<h2>Go from "I am not sure" to "I can prove it"</h2><p class="hl">Most people guess what is true online. You will know how to check, using only information that is open to everyone.</p>
<div class="whyg">${WHY.map((w,i)=>`<div class="card why" style="--i:${i}"><svg viewBox="0 0 48 48" aria-hidden="true">${w[0]}</svg><h3>${w[1]}</h3><p>${w[2]}</p></div>`).join('')}</div>
<p class="whyf"><b>You can start from zero.</b> No technical background is needed. You begin as a Recruit and finish as a Lead, able to run a full investigation on your own.</p>`}
