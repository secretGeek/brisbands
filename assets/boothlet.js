(function(){
var COUNT=1348;
var script=document.currentScript;
if(!script)return;
var root=new URL("../",script.src);
var random=document.querySelector(".bl-random");
if(random&&COUNT>0){random.addEventListener("click",function(e){
e.preventDefault();
location.href=new URL("go/"+(1+Math.floor(Math.random()*COUNT))+".html",root).href;
});}
document.querySelectorAll("table.bl-sortable").forEach(function(t){
var heads=t.querySelectorAll("th"),dir=0,col=-1;
function key(tr,i){var td=tr.children[i];return(td.getAttribute("data-sort")!==null?td.getAttribute("data-sort"):td.textContent).trim();}
function cmp(a,b){if(!a||!b)return a===b?0:a?-1:1;var x=Number(a),y=Number(b);if(isFinite(x)&&isFinite(y))return x-y;return a.localeCompare(b,undefined,{numeric:true,sensitivity:"base"});}
heads.forEach(function(th,i){var b=th.querySelector("button");if(!b)return;b.addEventListener("click",function(){
dir=col===i?-dir:1;col=i;
var body=t.tBodies[0],rows=Array.prototype.slice.call(body.rows);
rows.sort(function(r,s){return dir*cmp(key(r,i),key(s,i));});
rows.forEach(function(r){body.appendChild(r);});
heads.forEach(function(h){h.removeAttribute("aria-sort");});
th.setAttribute("aria-sort",dir>0?"ascending":"descending");
});});
});
document.querySelectorAll("button.yt-play[data-yt]").forEach(function(b){b.addEventListener("click",function(){
var f=document.createElement("iframe");f.src=b.getAttribute("data-yt");f.title="YouTube video";
f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
b.parentNode.replaceChild(f,b);
});});
var input=document.querySelector(".bl-search input");
var box=document.querySelector(".bl-results");
if(!input||!box)return;
var pagefind=null,loading=null,timer=null;
function note(text){box.hidden=false;box.textContent="";var p=document.createElement("div");p.className="bl-note";p.textContent=text;box.appendChild(p);}
function load(){
if(!loading){loading=import(new URL("pagefind/pagefind.js",root).href).then(function(m){pagefind=m;return m;}).catch(function(){
loading=null;note("Search isn\u2019t available here. It needs the site to be served from a web server (it can\u2019t run from a file opened on this computer).");return null;});}
return loading;
}
async function run(){
var q=input.value.trim();
if(!q){box.hidden=true;return;}
var pf=await load();
if(!pf)return;
var found=await pf.search(q);
var shown=await Promise.all(found.results.slice(0,8).map(function(r){return r.data();}));
if(input.value.trim()!==q)return;
box.textContent="";
if(!shown.length){note("Nothing found.");return;}
shown.forEach(function(d){
var a=document.createElement("a");
a.href=new URL(d.url.replace(/^\//,""),root).href;
var t=document.createElement("strong");t.textContent=(d.meta&&d.meta.title)||d.url;a.appendChild(t);
var s=document.createElement("small");s.innerHTML=d.excerpt;a.appendChild(s);
box.appendChild(a);
});
box.hidden=false;
}
input.addEventListener("focus",function(){load();});
input.addEventListener("input",function(){clearTimeout(timer);timer=setTimeout(run,150);});
input.addEventListener("keydown",function(e){if(e.key==="Escape"){box.hidden=true;}});
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".bl-search"))box.hidden=true;});
})();
