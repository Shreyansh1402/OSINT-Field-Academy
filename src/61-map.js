/* ---------- map hero ---------- */
const mapS=$('#map');
const drawMap=()=>{const W=mapS.clientWidth,H=mapS.clientHeight;if(!W||!H)return;const small=W<600;
 const cont=(cx,cy,base,step,n,seed)=>{let o='';for(let i=0;i<n;i++){let d='';for(let a=0;a<=64;a++){const t=a/64*Math.PI*2;const r=(base+i*step)*(1+0.13*Math.sin(3*t+seed+i*0.3)+0.07*Math.cos(5*t+seed*2));d+=(a?'L':'M')+(cx+Math.cos(t)*r*1.35).toFixed(1)+' '+(cy+Math.sin(t)*r*0.8).toFixed(1)}o+=`<path d="${d}Z" fill="${i===n-1?'var(--bg)':'none'}" fill-opacity="${i===n-1?.0:0}" stroke="var(--brown)" stroke-opacity="${0.25+0.07*(n-i)}" stroke-width="${i%3===0?1.6:0.9}"/>`}return o};
 const land=`M${W*0.18} ${H} C ${W*0.1} ${H*0.6}, ${W*0.32} ${H*0.42}, ${W*0.3} ${H*0.2} S ${W*0.55} ${-10}, ${W*0.7} ${-10} L ${W+10} -10 L ${W+10} ${H} Z`;
 const pts=[[.16,.86],[.36,.62],[.52,.74],[.7,.42],[.88,.18]].map(([x,y])=>[small?x*W:W*(0.3+x*0.68),y*H]);
 const lv=LEVELS.map(l=>l.mods.filter(m=>S.mods[m.id]).length/l.mods.length);
 let path='M'+pts[0].join(' ');for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];path+=` C ${x0+(x1-x0)*0.5} ${y0}, ${x0+(x1-x0)*0.5} ${y1}, ${x1} ${y1}`}
 const segs=[];for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];segs.push(`M${x0} ${y0} C ${x0+(x1-x0)*0.5} ${y0}, ${x0+(x1-x0)*0.5} ${y1}, ${x1} ${y1}`)}
 mapS.innerHTML=`<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="var(--brown)" stroke-opacity=".12" stroke-width="2"/></pattern></defs>
  <path d="${land}" fill="var(--bg)"/><path d="${land}" fill="url(#hatch)" opacity=".5"/><path d="${land}" fill="none" stroke="var(--ink)" stroke-width="2"/>
  <g class="drift">${cont(W*0.78,H*0.3,20,small?12:18,small?6:9,1)}</g><g class="drift d2">${cont(W*0.5,H*0.78,16,small?10:14,small?5:7,4)}</g>
  ${Array.from({length:7},(_,i)=>`<line x1="${W*0.05+i*W*0.15}" y1="0" x2="${W*0.05+i*W*0.15}" y2="${H}" stroke="var(--ink)" stroke-opacity=".06"/>`).join('')}
  <path class="ahead" d="${path}" fill="none" stroke="var(--brown)" stroke-width="3" stroke-dasharray="8 8"/>
  ${segs.map((d,i)=>{const done=lv[i]===1;return done?`<path class="rt" pathLength="1" d="${d}" fill="none" stroke="var(--mag)" stroke-width="5" style="animation-delay:${i*0.5}s"/>`:''}).join('')}
  <circle class="trav" r="5" style="offset-path:path('${path}')"/>${(()=>{const c=lv.findIndex(p=>p<1);if(c<0)return'';const [x,y]=pts[c];return `<circle class="ping" cx="${x}" cy="${y}" r="16"/><circle class="ping p2" cx="${x}" cy="${y}" r="16"/>`})()}
  ${pts.map(([x,y],i)=>{const p=lv[i];const lab=LEVELS[i].n.split('·')[1].trim();const right=x<W*0.75;return `<g><circle cx="${x}" cy="${y}" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/><path d="M${x} ${y-15} A15 15 0 ${p>0.5?1:0} 1 ${x+15*Math.sin(p*6.283)} ${y-15*Math.cos(p*6.283)}" fill="none" stroke="var(--mag)" stroke-width="5" ${p>=1?'style="display:none"':''}/>${p>=1?`<circle cx="${x}" cy="${y}" r="15" fill="none" stroke="var(--mag)" stroke-width="5"/>`:''}<text x="${x}" y="${y+5}" text-anchor="middle" font-weight="800" font-size="14" fill="var(--ink)">${i+1}</text>${small&&i%2?'':`<g transform="translate(${right?x+24:x-24},${y-6})"><rect x="${right?-4:-184}" y="-14" width="188" height="40" rx="4" fill="var(--bg)" stroke="var(--line)"/><text x="${right?4:-176}" y="2" font-size="13" font-weight="800" fill="var(--ink)">${esc(lab)}</text><text x="${right?4:-176}" y="19" font-size="12" fill="var(--mute)">${esc(LEVELS[i].t)} · ${Math.round(p*100)}%</text></g>`}</g>`}).join('')}`};
const mapRO=new ResizeObserver(drawMap);mapRO.observe(mapS);

