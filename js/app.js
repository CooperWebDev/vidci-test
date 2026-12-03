"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches, FINE=matchMedia("(hover:hover) and (pointer:fine)").matches;
const ICON={
 dl:'<svg viewBox="0 0 24 24"><path d="M12 3v12m0 0l-5-5m5 5l5-5M4 20h16"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M7 4l13 8-13 8z"/></svg>',
 arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>',
 chev:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
 plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
 folder:'<svg viewBox="0 0 24 24"><path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
 link:'<svg viewBox="0 0 24 24"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1"/></svg>',
 ext:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/></svg>',
 full:'<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 19V5m-6 6l6-6 6 6"/></svg>',
 info:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
 gift:'<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="4"/><path d="M12 8v13M5 12v9h14v-9M8 8a2.5 2.5 0 110-5c2 0 4 2.5 4 5 0-2.5 2-5 4-5a2.5 2.5 0 110 5"/></svg>',
 film:'<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>',
 layers:'<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/></svg>',
 sparkle:'<svg viewBox="0 0 24 24"><path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4"/></svg>',
 swap:'<svg viewBox="0 0 24 24"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>',
 dots:'<svg viewBox="0 0 24 24"><circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/></svg>'};
const CATICON={footage:ICON.film,"green-screens":ICON.layers,overlays:ICON.sparkle,transitions:ICON.swap,more:ICON.dots};
const LOGO='<svg class="logo-mark" viewBox="0 0 72 72"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d9c2ff"/><stop offset=".55" stop-color="#8b4dff"/><stop offset="1" stop-color="#5322d6"/></linearGradient></defs><ellipse cx="36" cy="38" rx="31" ry="12" transform="rotate(-24 36 38)" fill="none" stroke="url(#lg)" stroke-width="2.2" opacity=".85"/><path d="M24 14L56 36 24 58Z" fill="url(#lg)" stroke="url(#lg)" stroke-width="7" stroke-linejoin="round"/><path d="M31 28l11 8-11 8z" fill="#0b0716" stroke="#0b0716" stroke-width="3" stroke-linejoin="round"/></svg>';

/* ---------- data helpers ---------- */
const slugify=t=>String(t).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")||"resource";
{const seen={};RESOURCES.forEach(r=>{if(!r.slug){let s=slugify(r.title),n=seen[s]=(seen[s]||0)+1;r.slug=n>1?s+"-"+n:s}})}
const catName=id=>(CATEGORIES.find(c=>c.id===id)||{}).name||"";
// Turn a normal Mega share link into Mega's embeddable viewer URL, so it shows inside VIDCI.
function megaEmbed(link){
 if(!link) return null; let m;
 if(m=link.match(/mega\.(?:nz|io)\/folder\/([\w-]+)#([\w-]+)/)) return {kind:"folder",url:`https://mega.nz/embedfolder/${m[1]}#${m[2]}`};
 if(m=link.match(/mega\.(?:nz|io)\/file\/([\w-]+)#([\w-]+)/)) return {kind:"file",url:`https://mega.nz/embed/${m[1]}#${m[2]}`};
 if(m=link.match(/mega\.(?:nz|io)\/#F!([\w-]+)!([\w-]+)/)) return {kind:"folder",url:`https://mega.nz/embedfolder/${m[1]}#${m[2]}`};
 if(m=link.match(/mega\.(?:nz|io)\/#!([\w-]+)!([\w-]+)/)) return {kind:"file",url:`https://mega.nz/embed/${m[1]}#${m[2]}`};
 return null;
}
const thumbUrl=t=>!t?"":/^(https?:|data:|blob:|\/)/.test(t)?t:encodeURI(t.includes("/")?t:"thumbs/"+t);
const card=(r,i=0)=>{
 const f=r.type==="folder", th=thumbUrl(r.thumb), live=!!r.link;
 const inner=`<div class="thumb t-${esc(r.cat)}">${th?`<img src="${esc(th)}" alt="" loading="lazy" decoding="async" width="960" height="540">`:""}
 ${live?`<span class="badge">${f?"Pack":"Clip"}</span><span class="play">${ICON.play}</span>`:`<span class="badge soon">Coming soon</span>`}
 <span class="dur">${f?ICON.folder+" "+esc(r.count||"Folder"):esc(r.dur)}</span></div>
 <div class="meta"><div><h3>${esc(r.title)}</h3><small>${r.downloads?esc(r.downloads)+" downloads":esc(catName(r.cat))+" · Free"}</small></div>${live?`<span class="dlb">${ICON.arrow}</span>`:""}</div>`;
 return live?`<a class="card rv" style="--d:${i}" href="view.html?r=${encodeURIComponent(r.slug)}" aria-label="Open ${esc(r.title)}">${inner}</a>`
            :`<article class="card soon rv" style="--d:${i}">${inner}</article>`;
};
const cardList=l=>l.map(card).join("");

/* ---------- shell ---------- */
const page=document.body.dataset.page;
const nav=[["index.html","Home","home"],["browse.html","Browse","browse"],["about.html","About","about"],["contact.html","Contact","contact"]];
if(page!=="admin"||true) document.body.insertAdjacentHTML("afterbegin",`<div class="progress" aria-hidden="true"></div><div class="bg" aria-hidden="true"><i></i><i></i><i></i></div><canvas id="fx" aria-hidden="true"></canvas><div class="glow" aria-hidden="true"></div><header class="top"><a class="brand" href="index.html" aria-label="VIDCI home">${LOGO}<span>VIDCI</span></a>
<nav aria-label="Main">${nav.slice(0,3).map(n=>`<a href="${n[0]}" class="${page===n[2]?"on":""}">${n[1]}</a>`).join("")}</nav>
<form class="search" action="browse.html" role="search">${ICON.search}<input name="q" placeholder="Search resources…" aria-label="Search resources" autocomplete="off"><kbd title="Press / to search">/</kbd></form>
<button class="btn" id="install" hidden>${ICON.dl} Install app</button></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer class="foot"><a class="brand" href="index.html">${LOGO}<span>VIDCI</span></a>
<nav>${nav.map(n=>`<a href="${n[0]}">${n[1]}</a>`).join("")}</nav><p>Create more. With VIDCI. © ${new Date().getFullYear()}</p></footer>
<nav class="tabs" aria-label="Tabs">${nav.slice(0,3).map(n=>`<a href="${n[0]}" class="${page===n[2]?"on":""}">${n[1]}</a>`).join("")}</nav>
<button class="totop" aria-label="Back to top">${ICON.up}</button><div class="toast" role="status" aria-live="polite"></div>
<div class="pal" role="dialog" aria-label="Quick search"><div><input placeholder="Search resources or jump to a page…" aria-label="Quick search"><ul></ul></div></div>`);
const toast=m=>{const t=$(".toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),2200)};

/* preloader: first visit of the session, home page only */
(()=>{let seen=0;try{seen=sessionStorage.getItem("vidci-pre")}catch(e){}
 if(page!=="home"||seen||RM)return;try{sessionStorage.setItem("vidci-pre","1")}catch(e){}
 const p=document.createElement("div");p.className="pre";p.innerHTML=`<div>${LOGO}<b>VIDCI</b><u></u></div>`;document.body.append(p);
 const go=()=>setTimeout(()=>{p.classList.add("done");setTimeout(()=>p.remove(),900)},500);
 document.readyState==="complete"?go():addEventListener("load",go);setTimeout(go,2500)})();

/* ---------- reveal on scroll ---------- */
const io="IntersectionObserver" in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12,rootMargin:"0px 0px -40px 0px"}):null;
const reveal=(root=document)=>$$(".rv:not(.in)",root).forEach(el=>io?io.observe(el):el.classList.add("in"));

/* ---------- home ---------- */
const live=RESOURCES.filter(r=>r.link);
const trend=$("#trending"); if(trend){trend.innerHTML=cardList([...live,...RESOURCES.filter(r=>!r.link)].slice(0,4))}
const cats=$("#cats"); if(cats) cats.innerHTML=CATEGORIES.map((c,i)=>`<a class="cat t-${c.id} rv" style="--d:${i}" href="browse.html?cat=${c.id}"><span class="ico">${CATICON[c.id]||""}</span><span class="go">${ICON.arrow}</span><b>${c.name}</b><small>${c.sub}</small></a>`).join("");
const marq=$("#marq"); if(marq){const w=["Footage","Green Screens","Overlays","Transitions","Free forever","No sign up","Download. Edit. Create."];const h=w.map(x=>`<span>${x}</span>`).join("");marq.innerHTML=`<div>${h}${h}</div>`}
$$("[data-count]").forEach(el=>{const t=el.dataset.count==="live"?live.length:el.dataset.count==="cats"?CATEGORIES.length:+el.dataset.count;el.dataset.t=t;el.textContent="0"+(el.dataset.suf||"")});
const counters=()=>$$("[data-t]").forEach(el=>{if(el.dataset.run)return;const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();el.dataset.run=1;const t=+el.dataset.t,s=el.dataset.suf||"",d=RM?0:1200,t0=performance.now();
 (function f(n){const k=d?Math.min(1,(n-t0)/d):1;el.textContent=Math.round(t*(1-Math.pow(1-k,3)))+s;if(k<1)requestAnimationFrame(f)})(t0)});o.observe(el)});
counters();
// hero: split letters + rotating words
const h1=$(".hero h1"); if(h1){const t=h1.textContent;h1.setAttribute("aria-label",t);h1.innerHTML=[...t].map((c,i)=>`<span aria-hidden="true" style="--i:${i}">${c}</span>`).join("")}
const rot=$(".rot"); if(rot){const W=["footage","green screens","overlays","transitions","your next edit"];let wi=0,ci=W[0].length;
 if(RM){rot.textContent=W[0]}else{let del=false;(function tick(){const w=W[wi];rot.textContent=w.slice(0,ci);let ms=del?35:80;
  if(!del&&ci===w.length){del=true;ms=1500}else if(del&&ci===0){del=false;wi=(wi+1)%W.length;ms=300}else ci+=del?-1:1;setTimeout(tick,ms)})()}}
// "Faq" icons
$$(".faq summary").forEach(s=>s.insertAdjacentHTML("beforeend",ICON.plus));

/* ---------- browse ---------- */
const grid=$("#grid");
if(grid){
 const p=new URLSearchParams(location.search); let cat=p.get("cat")||"all",q=(p.get("q")||"").toLowerCase().trim();
 const chips=$("#chips"), box=$("#q"), cnt=$("#count"); box.value=p.get("q")||"";
 const draw=()=>{chips.innerHTML=[{id:"all",name:"All"},...CATEGORIES].map(c=>`<button class="chip ${c.id===cat?"on":""}" data-c="${c.id}">${c.name}</button>`).join("");
  const list=RESOURCES.filter(r=>(cat==="all"||r.cat===cat)&&(r.title+" "+catName(r.cat)+" "+(r.desc||"")).toLowerCase().includes(q));
  grid.innerHTML=list.length?cardList(list):"<p class='empty'>Nothing found. Try another word or category.</p>";
  cnt.textContent=`${list.length} result${list.length===1?"":"s"}`;reveal(grid);
  const u=new URL(location);cat==="all"?u.searchParams.delete("cat"):u.searchParams.set("cat",cat);q?u.searchParams.set("q",q):u.searchParams.delete("q");history.replaceState(null,"",u)};
 chips.onclick=e=>{const b=e.target.closest("[data-c]");if(b){cat=b.dataset.c;draw()}};
 box.oninput=()=>{q=box.value.toLowerCase().trim();draw()}; draw();
}

/* ---------- resource viewer (shows the Mega folder inside VIDCI) ---------- */
const view=$("#view");
if(view){
 const id=new URLSearchParams(location.search).get("r"); const r=RESOURCES.find(x=>x.slug===id&&x.link);
 if(!r){view.innerHTML=`<div class="nf"><h1>Resource not found</h1><p>That link may be old. Browse everything we have instead.</p><a class="btn" href="browse.html">Browse resources</a></div>`}
 else{
  const em=megaEmbed(r.link), f=r.type==="folder"; document.title=`${r.title} – VIDCI`;
  const md=$('meta[name="description"]');if(md)md.content=r.desc||`${r.title} – free on VIDCI`;
  const related=live.filter(x=>x!==r).slice(0,4);
  view.innerHTML=`<nav class="crumbs" aria-label="Breadcrumb"><a href="browse.html">Browse</a>${ICON.chev}<a href="browse.html?cat=${esc(r.cat)}">${esc(catName(r.cat))}</a>${ICON.chev}<span>${esc(r.title)}</span></nav>
  <div class="vh"><div><h1>${esc(r.title)}</h1>${r.desc?`<p>${esc(r.desc)}</p>`:""}<div class="pills"><span class="pill">${f?ICON.folder:ICON.play} ${esc(f?(r.count||"Folder"):(r.dur||"Video"))}</span><span class="pill">${ICON.gift} Free download</span><span class="pill">${ICON.bolt} No sign up</span></div></div>
  <div class="acts"><button class="btn ghost" id="share">${ICON.link} Copy link</button>${em?`<button class="btn ghost" id="fs">${ICON.full} Fullscreen</button>`:""}<a class="btn" href="${esc(r.link)}" target="_blank" rel="noopener">${ICON.ext} Open on Mega</a></div></div>
  ${em?`<div class="frame rv in"><div class="bar"><i></i><i></i><i></i><span>${ICON.lock} Secure library · powered by Mega</span><b>Live</b></div>
   <div class="load" id="load">${LOGO}<p>Loading ${f?"folder":"file"}…</p><div class="fb"><a class="btn" href="${esc(r.link)}" target="_blank" rel="noopener">${ICON.ext} Taking long? Open on Mega</a></div></div>
   <iframe id="fr" title="${esc(r.title)}" src="${esc(em.url)}" allow="fullscreen; autoplay; clipboard-write" allowfullscreen referrerpolicy="no-referrer"></iframe></div>
   <div class="note">${ICON.info}<span>Pick the videos you want and hit download right here. If your browser blocks the download inside the viewer, use <b>Open on Mega</b> — it's the same files.</span></div>`
  :`<div class="note">${ICON.info}<span>This resource opens from its own download link.</span></div>`}
  ${related.length?`<div class="sec"><h2>More free resources</h2><a href="browse.html">View all ${ICON.arrow}</a></div><div class="grid" id="rel">${cardList(related)}</div>`:""}`;
  const fr=$("#fr"),ld=$("#load");
  if(fr){const ready=()=>{fr.classList.add("ready");ld.classList.add("gone")};fr.addEventListener("load",()=>setTimeout(ready,350));
   setTimeout(()=>ld&&ld.classList.add("slow"),8000);
   $("#fs").onclick=()=>{const fm=$(".frame");(fm.requestFullscreen||fm.webkitRequestFullscreen||(()=>toast("Fullscreen isn't supported here")))?.call(fm)}}
  $("#share").onclick=async()=>{try{await navigator.clipboard.writeText(location.href);toast("Link copied")}catch(e){toast("Copy failed — copy the address bar instead")}};
  reveal(view);
 }
}

/* ---------- global effects ---------- */
// scroll: progress bar, sticky header, back-to-top, hero parallax
{const bar=$(".progress"),top=$(".top"),tt=$(".totop"),moon=$(".moon"),tor=$(".torii");let tick=0;
 const on=()=>{tick=0;const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?y/m:0})`;top.classList.toggle("sm",y>40);tt.classList.toggle("on",y>600);
  if(!RM&&y<900){if(moon)moon.style.transform=`translateY(${y*.25}px)`;if(tor)tor.style.transform=`translateY(${y*.08}px)`}};
 addEventListener("scroll",()=>{if(!tick)tick=requestAnimationFrame(on)},{passive:true});on();
 tt.onclick=()=>scrollTo({top:0,behavior:RM?"auto":"smooth"})}
// cursor glow, card tilt + spotlight
if(FINE&&!RM){const g=$(".glow");
 addEventListener("pointermove",e=>{g.classList.add("on");g.style.transform=`translate3d(${e.clientX}px,${e.clientY}px,0)`;
  const c=e.target.closest&&e.target.closest(".card,.cat");if(!c)return;const b=c.getBoundingClientRect(),x=(e.clientX-b.left)/b.width,y=(e.clientY-b.top)/b.height;
  c.style.setProperty("--mx",x*100+"%");c.style.setProperty("--my",y*100+"%");
  if(c.classList.contains("card")&&!c.classList.contains("soon")){c.style.setProperty("--ry",(x-.5)*8+"deg");c.style.setProperty("--rx",(.5-y)*6+"deg")}},{passive:true});
 document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".card");if(c&&!c.contains(e.relatedTarget)){c.style.setProperty("--rx","0deg");c.style.setProperty("--ry","0deg")}});
 // magnetic buttons
 document.addEventListener("pointermove",e=>{const b=e.target.closest&&e.target.closest(".btn:not(.ghost)");if(!b)return;const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.2}px)`});
 document.addEventListener("pointerout",e=>{const b=e.target.closest&&e.target.closest(".btn");if(b)b.style.transform=""})}
// smooth page transitions
document.addEventListener("click",e=>{const a=e.target.closest("a[href]");if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute("download"))return;
 const u=new URL(a.href,location);if(u.origin!==location.origin||u.pathname===location.pathname&&u.search===location.search||RM||window.CSSViewTransitionRule)return;
 e.preventDefault();document.body.classList.add("leaving");setTimeout(()=>location.href=u.href,140)});
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});
// quick search palette (Ctrl/Cmd+K), "/" focuses search
{const pal=$(".pal"),inp=$(".pal input"),ul=$(".pal ul");let sel=0,items=[];
 const items0=[...nav.map(n=>({t:n[1],h:n[0],s:"Page"})),...live.map(r=>({t:r.title,h:"view.html?r="+encodeURIComponent(r.slug),s:catName(r.cat)})),...CATEGORIES.map(c=>({t:c.name,h:"browse.html?cat="+c.id,s:"Category"}))];
 const rend=()=>{const q=inp.value.toLowerCase();items=items0.filter(i=>i.t.toLowerCase().includes(q)).slice(0,8);sel=Math.min(sel,Math.max(0,items.length-1));
  ul.innerHTML=items.map((i,n)=>`<li><a href="${i.h}" class="${n===sel?"sel":""}">${ICON.arrow}<span>${esc(i.t)}</span><small>${esc(i.s)}</small></a></li>`).join("")||"<li><a>No matches</a></li>"};
 const open=()=>{pal.classList.add("on");inp.value="";sel=0;rend();inp.focus()},close=()=>pal.classList.remove("on");
 inp.oninput=()=>{sel=0;rend()};pal.onclick=e=>{if(e.target===pal)close()};
 addEventListener("keydown",e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();pal.classList.contains("on")?close():open()}
  else if(e.key==="/"&&!typing){const s=$(".top .search input");if(s&&s.offsetParent){e.preventDefault();s.focus()}else{e.preventDefault();open()}}
  else if(pal.classList.contains("on")){if(e.key==="Escape")close();else if(e.key==="ArrowDown"){e.preventDefault();sel=Math.min(sel+1,items.length-1);rend()}else if(e.key==="ArrowUp"){e.preventDefault();sel=Math.max(sel-1,0);rend()}else if(e.key==="Enter"&&items[sel])location.href=items[sel].h}})}
// particles with soft connecting lines + mouse repel
(()=>{const c=$("#fx"),x=c.getContext("2d");if(RM||(navigator.connection&&navigator.connection.saveData)||(navigator.hardwareConcurrency||8)<=2)return;let w,h,P=[],m={x:-999,y:-999},run=true;const dpr=Math.min(devicePixelRatio||1,2);
 const rs=()=>{w=innerWidth;h=innerHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);P=Array.from({length:Math.min(w<820?26:55,Math.floor(w/20))},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.5+.3,v:Math.random()*.25+.05,a:Math.random()*.6+.2,dx:0}))};
 rs();addEventListener("resize",rs);addEventListener("pointermove",e=>{m.x=e.clientX;m.y=e.clientY},{passive:true});
 document.addEventListener("visibilitychange",()=>{run=!document.hidden;if(run)t()});
 function t(){if(!run)return;x.clearRect(0,0,w,h);
  for(const p of P){p.y-=p.v;const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy);if(d<120){p.dx+=dx/d*.4}p.dx*=.92;p.x+=p.dx;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}
   x.fillStyle=`rgba(190,160,255,${p.a})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){x.strokeStyle=`rgba(167,121,255,${.13*(1-d/110)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
  requestAnimationFrame(t)}
 t()})();

reveal();

/* ---------- PWA ---------- */
if("serviceWorker" in navigator) addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
let dp; const ib=$("#install");
addEventListener("beforeinstallprompt",e=>{e.preventDefault();dp=e;ib.hidden=false});
if(/iphone|ipad/i.test(navigator.userAgent)&&!navigator.standalone) ib.hidden=false;
ib.onclick=async()=>{if(dp){dp.prompt();dp=null;ib.hidden=true}else alert("On iPhone: tap Share, then “Add to Home Screen”.")};

/* instant navigation: prefetch pages on hover / touch */
{const done=new Set;["pointerover","touchstart"].forEach(t=>document.addEventListener(t,e=>{const l=e.target.closest&&e.target.closest("a[href]");if(!l)return;
 const u=new URL(l.href,location);if(u.origin!==location.origin||u.pathname===location.pathname||done.has(u.href))return;done.add(u.href);
 const p=document.createElement("link");p.rel="prefetch";p.href=u.href;document.head.append(p)},{passive:true}))}
