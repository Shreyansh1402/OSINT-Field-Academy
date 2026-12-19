/* ---------- utilities ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=encodeURIComponent;
const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
const KEY='osint-academy-v1';
let S={mods:{},cases:{},field:{},notes:'',log:[],report:{}};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2200)};
async function copy(txt){try{await navigator.clipboard.writeText(txt);toast('Copied')}catch(e){const ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast('Copied')}catch(_){toast('Select and copy manually')}ta.remove()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b){copy(b.dataset.copy)}});
const cmd=c=>`<div class="cmd"><code>${esc(c)}</code><button data-copy="${esc(c)}">Copy</button></div>`;
const L=(href,name,sub)=>`<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(name)}<small>${esc(sub||'')}</small></a>`;
const parseHM=s=>{const m=String(s).match(/(\d{1,2})[:.h ]?(\d{2})/);return m?(+m[1])*60+(+m[2]):NaN};
const pad=n=>String(n).padStart(2,'0');
const fmtUTC=ms=>{const d=new Date(ms);return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`};
async function sha(alg,data){const buf=typeof data==='string'?new TextEncoder().encode(data):data;const h=await crypto.subtle.digest(alg,buf);return [...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('')}

/* ---------- core science ---------- */
function sun(ms,lat,lon){const r=Math.PI/180,d=ms/864e5-10957.5;const g=(357.529+0.98560028*d)*r;const q=280.459+0.98564736*d;const Lg=(q+1.915*Math.sin(g)+0.020*Math.sin(2*g))*r;const e=(23.439-3.6e-7*d)*r;const ra=Math.atan2(Math.cos(e)*Math.sin(Lg),Math.cos(Lg));const dec=Math.asin(Math.sin(e)*Math.sin(Lg));const gmst=((18.697374558+24.06570982441908*d)%24+24)%24;const H=(gmst*15+lon)*r-ra;const la=lat*r;const alt=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(H));const az=Math.atan2(-Math.sin(H)*Math.cos(dec),Math.cos(la)*Math.sin(dec)-Math.sin(la)*Math.cos(dec)*Math.cos(H));return{alt:alt/r,az:(az/r+360)%360}}
const TW_EPOCH=1288834974657n, DC_EPOCH=1420070400000n;
const snowMs=(id,ep)=>Number((BigInt(id)>>22n)+ep);
const makeSnow=(ms,ep,seq)=>(((BigInt(ms)-ep)<<22n)|BigInt(seq)).toString();
function parseCoord(str){
  const s=String(str).toUpperCase().replace(/,/g,' ');
  const tk=s.match(/[NSEW]|-?\d+(?:\.\d+)?/g)||[];const pre=/^\s*[NSEW]/.test(s);
  const groups=[];let cur={n:[],h:null};
  for(const t of tk){if(/[NSEW]/.test(t)){if(pre){if(cur.n.length){groups.push(cur);cur={n:[],h:null}}cur.h=t}else{cur.h=t;groups.push(cur);cur={n:[],h:null}}}else cur.n.push(+t)}
  if(cur.n.length)groups.push(cur);
  let g=groups;
  if(g.length===1&&!g[0].h){const n=g[0].n;if(n.length===2)g=[{n:[n[0]]},{n:[n[1]]}];else if(n.length===6)g=[{n:n.slice(0,3)},{n:n.slice(3)}];else if(n.length===4)g=[{n:n.slice(0,2)},{n:n.slice(2)}];else return null}
  if(g.length!==2)return null;
  const toD=o=>{const [d,m=0,sec=0]=o.n;let v=Math.abs(d)+m/60+sec/3600;if(d<0||o.h==='S'||o.h==='W')v=-v;return v};
  let a=toD(g[0]),b=toD(g[1]);if(g[0].h==='E'||g[0].h==='W'){[a,b]=[b,a]}
  if(Math.abs(a)>90||Math.abs(b)>180)return null;return{lat:a,lon:b};
}
const toDMS=(v,pos,neg)=>{const h=v<0?neg:pos;v=Math.abs(v);const d=Math.floor(v),mf=(v-d)*60,m=Math.floor(mf),s=((mf-m)*60).toFixed(1);return `${d}°${m}'${s}"${h}`};

/* ---------- EXIF parser ---------- */
const IFD0={0x010F:'Make',0x0110:'Model',0x0131:'Software',0x0132:'DateTime',0x013B:'Artist',0x8298:'Copyright',0x010E:'ImageDescription',0x0112:'Orientation'};
const EXT={0x9003:'DateTimeOriginal',0x9004:'DateTimeDigitized',0x9011:'OffsetTimeOriginal',0x829A:'ExposureTime',0x829D:'FNumber',0x8827:'ISO',0x920A:'FocalLength',0xA434:'LensModel',0xA433:'LensMake',0xA431:'BodySerialNumber',0xA420:'ImageUniqueID',0xA002:'PixelWidth',0xA003:'PixelHeight',0xA430:'CameraOwnerName'};
const GPST={1:'GPSLatitudeRef',2:'GPSLatitude',3:'GPSLongitudeRef',4:'GPSLongitude',6:'GPSAltitude',7:'GPSTimeStamp',29:'GPSDateStamp',17:'GPSImgDirection'};
function parseExif(buf){
  const v=new DataView(buf);if(v.byteLength<4||v.getUint16(0)!==0xFFD8)return null;
  let o=2;while(o<v.byteLength-10){const m=v.getUint16(o);if((m&0xFF00)!==0xFF00)break;const len=v.getUint16(o+2);if(m===0xFFE1&&v.getUint32(o+4)===0x45786966)return readTiff(v,o+10);if(m===0xFFDA)break;o+=2+len}
  return {};
}
function readTiff(v,t){
  const le=v.getUint16(t)===0x4949,u16=p=>v.getUint16(p,le),u32=p=>v.getUint32(p,le),out={};
  const sz={1:1,2:1,3:2,4:4,5:8,7:1,9:4,10:8};
  const val=e=>{const type=u16(e+2),n=u32(e+4),p=(sz[type]||1)*n>4?t+u32(e+8):e+8;
    if(type===2){let s='';for(let i=0;i<n&&p+i<v.byteLength;i++){const c=v.getUint8(p+i);if(!c)break;s+=String.fromCharCode(c)}return s.trim()}
    const a=[];for(let i=0;i<Math.min(n,16);i++){if(type===3)a.push(u16(p+i*2));else if(type===4)a.push(u32(p+i*4));else if(type===5)a.push(u32(p+i*8)/(u32(p+i*8+4)||1));else if(type===10)a.push(v.getInt32(p+i*8,le)/(v.getInt32(p+i*8+4,le)||1));else if(type===9)a.push(v.getInt32(p+i*4,le));else a.push(v.getUint8(p+i))}
    return n===1?a[0]:a};
  const ifd=(off,names,depth)=>{const p=t+off;if(depth>3||p+2>v.byteLength)return;const c=u16(p);for(let i=0;i<c;i++){const e=p+2+i*12;if(e+12>v.byteLength)break;const tag=u16(e);try{if(names[tag])out[names[tag]]=val(e);if(tag===0x8769)ifd(u32(e+8),EXT,depth+1);if(tag===0x8825)ifd(u32(e+8),GPST,depth+1)}catch(_){}}};
  ifd(u32(t+4),IFD0,0);
  const dm=(a,r)=>Array.isArray(a)?(a[0]+(a[1]||0)/60+(a[2]||0)/3600)*(r==='S'||r==='W'?-1:1):null;
  if(out.GPSLatitude){out._lat=dm(out.GPSLatitude,out.GPSLatitudeRef);out._lon=dm(out.GPSLongitude,out.GPSLongitudeRef)}
  return out;
}

