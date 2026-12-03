(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PAGE=document.body.dataset.page;
const CATS={
 footage:{f:"footage.html",n:"Footage",d:"Cinematic clips and stock footage for your timeline.",i:"cam"},
 green:{f:"green-screens.html",n:"Green Screens",d:"Ready-to-key effects, characters and elements.",i:"scr"},
 overlay:{f:"overlays.html",n:"Overlays",d:"Grain, glitches, light leaks and textures.",i:"lay"},
 transition:{f:"transitions.html",n:"Transitions",d:"Clean transitions to connect your clips.",i:"trn"}};
const P={play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',dl:'<path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',home:'<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',chev:'<path d="M6 9l6 6 6-6"/>',close:'<path d="M6 6l12 12M18 6L6 18"/>',
 arrow:'<path d="M5 12h14m0 0l-6-6m6 6l-6 6"/>',cam:'<rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3"/>',
 scr:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',lay:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',trn:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const mark='<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#6d4bf0"/><path d="M12 9l12 7-12 7z" fill="#fff"/></svg>';
const isCat=!!CATS[PAGE];
ITEMS.forEach((x,n)=>x._n=n);

/* header, footer, tab bar */
const links=(PAGE==="home"?"":"index.html");
$("hdr").innerHTML=`<header><div class="wrap">
<a class="logo" href="index.html" aria-label="Vidci home">${mark}Vidci</a>
<nav class="main" aria-label="Main">
<a href="index.html" class="${PAGE==="home"?"on":""}">Home</a>
<a href="browse.html" class="${PAGE==="browse"?"on":""}">Browse</a>
<div class="dd"><button class="dd-b ${isCat?"on":""}" id="ddb" type="button" aria-haspopup="true" aria-expanded="false">Categories ${ic("chev")}</button>
<div class="menu" id="menu">${Object.values(CATS).map(c=>`<a href="${c.f}">${c.n}</a>`).join("")}<a href="browse.html">All resources</a></div></div>
<a href="about.html" class="${PAGE==="about"?"on":""}">About</a></nav>
<span class="sp"></span>
<form class="hsearch" id="hf" role="search">${ic("search")}<input id="q1" type="search" placeholder="Search resources" aria-label="Search resources"></form>
<button class="btn" id="install" type="button">${ic("dl")}Install app</button>
</div></header>`;
const soc=(SITE.social||[]).filter(s=>s.u);
$("ftr").innerHTML=`<footer><div class="wrap"><div class="fg">
<div><a class="logo" href="index.html">${mark}Vidci</a><p>Free footage, green screens, overlays and transitions for video editors.</p></div>
<div class="fc"><div><h4>Library</h4>${Object.values(CATS).map(c=>`<a href="${c.f}">${c.n}</a>`).join("")}<a href="browse.html">Browse all</a></div>
<div><h4>Vidci</h4><a href="about.html">About</a>${SITE.email?`<a href="mailto:${esc(SITE.email)}">Contact</a>`:""}${soc.map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener noreferrer">${esc(s.n)}</a>`).join("")}</div></div>
</div><div class="copy"><span>© ${new Date().getFullYear()} Vidci</span><span id="ios">On iPhone: tap Share, then Add to Home Screen to install.</span></div></div></footer>`;
const tab=(h,i,t,on)=>`<a href="${h}" class="${on?"on":""}">${ic(i)}${t}</a>`;
document.body.insertAdjacentHTML("beforeend",`<nav class="tabs" aria-label="App">${tab("index.html","home","Home",PAGE==="home")}${tab("browse.html","grid","Browse",PAGE==="browse"||isCat)}${tab("index.html#categories","cam","Categories",false)}${tab("about.html","info","About",PAGE==="about")}</nav>
<dialog id="dlg" aria-labelledby="mt"><button class="x" id="mx" type="button" aria-label="Close">${ic("close")}</button><div class="media" id="media"></div>
<div class="mb"><div><h2 id="mt"></h2><div class="facts" id="mf"></div></div><div class="acts"><a class="btn pri" id="mdl" target="_blank" rel="noopener noreferrer">${ic("dl")}Download</a><small id="mn"></small></div></div></dialog>`);

/* cards and preview */
const meta=i=>[CATS[i.cat]?CATS[i.cat].n:"",i.res,i.size].filter(Boolean).join(" · ");
const card=i=>`<button class="card" type="button" data-i="${i._n}"><div class="thumb t-${esc(i.cat)}"${i.img?` style="background-image:url('${esc(i.img)}')"`:""}>${i.img?"":`<span class="ph">${ic(CATS[i.cat]?CATS[i.cat].i:"cam")}</span>`}<span class="pl">${ic("play")}</span>${i.dur?`<span class="dur">${esc(i.dur)}</span>`:""}</div><div class="cb"><h3>${esc(i.title)}</h3><p>${esc(meta(i))}</p></div></button>`;
function embed(l){const m=String(l||"").match(/mega\.nz\/file\/([^#\/?]+)#(.+)$/)||String(l||"").match(/mega\.nz\/#!([^!]+)!(.+)$/);return m?`https://mega.nz/embed/${m[1]}#${m[2]}`:null}
const dlg=$("dlg"),media=$("media");
function openItem(n){
 const i=ITEMS[n];if(!i)return;
 $("mt").textContent=i.title;
 $("mf").innerHTML=[CATS[i.cat]&&CATS[i.cat].n,i.res,i.fmt,i.dur,i.size].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("");
 const e=i.src?null:embed(i.link);
 if(i.src)media.innerHTML=`<video controls preload="metadata" playsinline src="${esc(i.src)}"></video>`;
 else if(e)media.innerHTML=`<iframe src="${esc(e)}" allow="fullscreen; autoplay" allowfullscreen title="${esc(i.title)}"></iframe>`;
 else media.innerHTML='<p class="msg">Preview is not available yet for this file.</p>';
 const a=$("mdl");a.href=i.src||i.link;
 if(i.src){a.setAttribute("download","");a.removeAttribute("target")}else{a.removeAttribute("download");a.target="_blank"}
 $("mn").textContent=i.src?"":"Download is handled by Mega.";
 dlg.showModal();
}
function closeItem(){dlg.close()}
dlg.addEventListener("close",()=>{media.innerHTML=""});
dlg.addEventListener("click",e=>{if(e.target===dlg)closeItem()});
$("mx").addEventListener("click",closeItem);
document.addEventListener("click",e=>{const c=e.target.closest(".card");if(c)openItem(+c.dataset.i)});

/* page content */
const catCard=k=>{const c=CATS[k],n=ITEMS.filter(i=>i.cat===k).length;return `<a class="cc" href="${c.f}"><span class="ico">${ic(c.i)}</span><h3>${c.n}</h3><p>${c.d}</p><span class="n"><span>${n} ${n===1?"file":"files"}</span>${ic("arrow")}</span></a>`};
if($("cats"))$("cats").innerHTML=Object.keys(CATS).map(catCard).join("");
if($("others"))$("others").innerHTML=Object.keys(CATS).filter(k=>k!==PAGE).map(k=>`<a class="chip" href="${CATS[k].f}">${CATS[k].n}</a>`).join("");
if($("latest")){const f=ITEMS.filter(i=>i.featured);$("latest").innerHTML=(f.length?f:ITEMS).slice(0,8).map(card).join("")}
const NAME={all:"All",footage:"Footage",green:"Green screens",overlay:"Overlays",transition:"Transitions"};
let cat=isCat?PAGE:"all",term="";
function render(){
 if(!$("grid"))return;
 const list=ITEMS.filter(i=>(cat==="all"||i.cat===cat)&&(i.title+" "+(CATS[i.cat]?CATS[i.cat].n:"")).toLowerCase().includes(term));
 $("grid").innerHTML=list.length?list.map(card).join(""):`<p class="empty">${term?"No resources match your search.":"Nothing here yet. Check back soon."}</p>`;
 if($("count"))$("count").textContent=list.length+(list.length===1?" file":" files");
 if($("chips"))$("chips").innerHTML=Object.keys(NAME).map(k=>`<button class="chip" type="button" data-c="${k}" aria-pressed="${k===cat}">${NAME[k]}</button>`).join("");
}
if($("chips"))$("chips").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){cat=b.dataset.c;render()}});
const q=new URLSearchParams(location.search).get("q");
if(q){term=q.trim().toLowerCase();$("q1").value=q}
function setTerm(v){term=v.trim().toLowerCase();$("q1").value=v;if($("q2"))$("q2").value=v;render()}
const toBrowse=v=>{if(v.trim())location.href="browse.html?q="+encodeURIComponent(v.trim())};
$("q1").addEventListener("input",e=>{if($("grid"))setTerm(e.target.value)});
$("hf").addEventListener("submit",e=>{e.preventDefault();if(!$("grid"))toBrowse($("q1").value)});
if($("sf"))$("sf").addEventListener("submit",e=>{e.preventDefault();toBrowse($("q2").value)});
render();

/* categories dropdown */
document.addEventListener("click",e=>{
 if(e.target.closest("#ddb")){const o=$("menu").classList.toggle("open");$("ddb").setAttribute("aria-expanded",o);return}
 if(!e.target.closest(".dd")){$("menu").classList.remove("open");$("ddb").setAttribute("aria-expanded","false")}
});

/* install as app */
let ev;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();ev=e;$("install").style.display="inline-flex"});
$("install").onclick=async()=>{if(!ev)return;ev.prompt();await ev.userChoice;ev=null;$("install").style.display="none"};
addEventListener("appinstalled",()=>{$("install").style.display="none"});
if(/iphone|ipad|ipod/i.test(navigator.userAgent)&&!navigator.standalone)$("ios").style.display="inline";
if("serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
})();
