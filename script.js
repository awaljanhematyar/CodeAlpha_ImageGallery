const scenes=[
['Mountain Dawn','Nature','#f59e0b','#ef4444','#312e81','mountains'],
['Ocean Light','Nature','#06b6d4','#2563eb','#0f172a','waves'],
['Forest Mist','Nature','#22c55e','#14532d','#052e16','trees'],
['Desert Dunes','Nature','#fbbf24','#b45309','#451a03','dunes'],
['City Skyline','City','#38bdf8','#6366f1','#111827','city'],
['Neon Streets','City','#ec4899','#8b5cf6','#1e1b4b','city'],
['Old Town','City','#f97316','#7c2d12','#1c1917','city'],
['Harbour Night','City','#0ea5e9','#1e3a8a','#020617','waves'],
['Geometric Bloom','Abstract','#a855f7','#ec4899','#2e1065','circles'],
['Golden Spiral','Abstract','#facc15','#f97316','#431407','circles'],
['Blue Waves','Abstract','#22d3ee','#3b82f6','#172554','waves'],
['Sunset Peaks','Abstract','#fb7185','#7c3aed','#1e1b4b','mountains']];
function art(s,big){const[t,c,a,b,d,kind]=s;let shapes='';
 if(kind==='mountains')shapes=`<circle cx="320" cy="70" r="34" fill="${a}"/><polygon points="0,220 130,80 260,220" fill="${b}" opacity=".85"/><polygon points="150,220 290,55 430,220" fill="${d}"/><polygon points="255,95 290,55 325,95 305,88 290,100 275,88" fill="#fff"/>`;
 else if(kind==='waves')shapes=`<circle cx="90" cy="60" r="28" fill="${a}"/>`+[0,1,2,3].map(i=>`<path d="M0 ${120+i*28} Q 100 ${95+i*28} 200 ${120+i*28} T 400 ${120+i*28} V240 H0 Z" fill="${i%2?b:a}" opacity="${.45+i*.15}"/>`).join('');
 else if(kind==='trees')shapes=`<circle cx="330" cy="55" r="26" fill="#fef9c3"/>`+[40,110,185,265,340].map((x,i)=>`<polygon points="${x},215 ${x+32},${70+i*12} ${x+64},215" fill="${i%2?b:a}" opacity=".9"/><rect x="${x+27}" y="210" width="10" height="24" fill="#3f2d20"/>`).join('');
 else if(kind==='dunes')shapes=`<circle cx="200" cy="75" r="40" fill="${a}"/><path d="M0 150 Q140 95 280 145 T400 140 V240 H0Z" fill="${b}"/><path d="M0 190 Q160 140 400 185 V240 H0Z" fill="${d}" opacity=".8"/>`;
 else if(kind==='city')shapes=`<circle cx="345" cy="48" r="22" fill="#fef9c3"/>`+[10,70,135,205,275,335].map((x,i)=>{const h=90+((i*37)%80);let win='';for(let r=0;r<5;r++)for(let c2=0;c2<3;c2++)if((i+r+c2)%2)win+=`<rect x="${x+8+c2*15}" y="${240-h+12+r*20}" width="8" height="10" fill="${a}"/>`;return `<rect x="${x}" y="${240-h}" width="55" height="${h}" fill="${d}"/>${win}`}).join('');
 else shapes=[0,1,2,3,4].map(i=>`<circle cx="${200}" cy="120" r="${95-i*17}" fill="none" stroke="${i%2?a:b}" stroke-width="13" opacity="${.95-i*.13}"/>`).join('')+`<circle cx="200" cy="120" r="14" fill="${a}"/>`;
 return `<svg viewBox="0 0 400 240" role="img" aria-label="${t}"><defs><linearGradient id="g${t.replace(/\s/g,'')}${big?'b':''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="400" height="240" fill="url(#g${t.replace(/\s/g,'')}${big?'b':''})"/>${shapes}</svg>`}
const grid=document.getElementById('grid'),filters=document.getElementById('filters'),search=document.getElementById('search'),empty=document.getElementById('empty');
let cat='All',visible=[],idx=0;
['All','Nature','City','Abstract'].forEach(c=>{const b=document.createElement('button');b.textContent=c;if(c==='All')b.className='active';
 b.onclick=()=>{cat=c;[...filters.children].forEach(x=>x.classList.toggle('active',x===b));render()};filters.appendChild(b)});
function render(){const q=search.value.trim().toLowerCase();
 visible=scenes.filter(s=>(cat==='All'||s[1]===cat)&&s[0].toLowerCase().includes(q));
 grid.innerHTML='';empty.hidden=visible.length>0;
 visible.forEach((s,i)=>{const card=document.createElement('article');card.className='card';
  card.innerHTML=art(s)+`<div class="meta"><h3>${s[0]}</h3><span class="tag">${s[1]}</span></div>`;
  card.onclick=()=>open(i);grid.appendChild(card)})}
search.oninput=render;
const lb=document.getElementById('lightbox');
function open(i){idx=i;draw();lb.hidden=false}
function draw(){document.getElementById('lbArt').innerHTML=art(visible[idx],true);
 document.getElementById('lbCap').textContent=visible[idx][0]+' · '+visible[idx][1]+' · '+(idx+1)+' / '+visible.length}
function step(n){idx=(idx+n+visible.length)%visible.length;draw()}
document.getElementById('lbClose').onclick=()=>lb.hidden=true;
document.getElementById('lbPrev').onclick=()=>step(-1);
document.getElementById('lbNext').onclick=()=>step(1);
lb.onclick=e=>{if(e.target===lb)lb.hidden=true};
document.addEventListener('keydown',e=>{if(lb.hidden)return;
 if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});
render();