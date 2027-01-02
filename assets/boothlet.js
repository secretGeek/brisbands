(function(){
var COUNT=3508;
var script=document.currentScript;
if(!script)return;
var root=new URL("../",script.src);
var random=document.querySelector(".bl-random");
if(random&&COUNT>0){random.addEventListener("click",function(e){
e.preventDefault();
location.href=new URL("go/"+(1+Math.floor(Math.random()*COUNT))+".html",root).href;
});}
document.querySelectorAll("[data-blog-toggle]").forEach(function(b){
var p=b.closest(".bl-panel"),on=false;
b.addEventListener("click",function(){on=!on;
p.querySelector("[data-blog-list=new]").hidden=on;
p.querySelector("[data-blog-list=old]").hidden=!on;
b.textContent=b.getAttribute(on?"data-new":"data-old");
});});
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
document.querySelectorAll(".item-cover").forEach(function(c){
var img=c.querySelector(".item-cover-image");if(!img)return;
function shape(){var w=img.naturalWidth,h=img.naturalHeight;
c.setAttribute("data-cover-shape",h>0&&w/h>=1.3&&w>=1000?"wide":"narrow");}
if(img.complete){if(img.naturalWidth)shape();else img.style.display="none";}
img.addEventListener("load",shape);
img.addEventListener("error",function(){img.style.display="none";});
c.addEventListener("click",function(ev){if(c.getAttribute("data-cover-shape")!=="wide"||ev.target===img||(ev.target.closest&&ev.target.closest("a,button")))return;img.click();});
});
(function(){
var all=Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]")).filter(function(e){return e.tagName!=="IMG"||!e.closest("a");});
if(!all.length)return;
function srcOf(e){return e.tagName==="IMG"?e.currentSrc||e.src:e.href;}
function altOf(e){var i=e.tagName==="IMG"?e:e.querySelector("img");return i?i.alt:"";}
var box=null,at=0,opener=null;
function show(n){at=(n+all.length)%all.length;var img=box.querySelector("img"),cap=box.querySelector(".bl-lb-caption"),a=altOf(all[at]);
img.src=srcOf(all[at]);img.alt=a;cap.textContent=a+(all.length>1?(a?"  ·  ":"")+(at+1)+" of "+all.length:"");
var c=all[at].getAttribute("data-credit");box.querySelector(".bl-lb-credit").textContent=c?"Credit: "+c:"";}
function close(){if(!box)return;document.removeEventListener("keydown",key,true);box.remove();box=null;if(opener&&opener.focus)opener.focus();}
function key(e){if(e.key==="Escape"){e.preventDefault();close();}else if(all.length>1&&e.key==="ArrowLeft"){e.preventDefault();show(at-1);}else if(all.length>1&&e.key==="ArrowRight"){e.preventDefault();show(at+1);}}
function btn(cls,label,text,fn){var b=document.createElement("button");b.type="button";b.className=cls;b.setAttribute("aria-label",label);b.textContent=text;b.addEventListener("click",function(e){e.stopPropagation();fn();});return b;}
function open(n){opener=document.activeElement;box=document.createElement("div");box.className="bl-lightbox";box.setAttribute("role","dialog");box.setAttribute("aria-modal","true");box.setAttribute("aria-label","Images");
box.appendChild(document.createElement("img"));var cap=document.createElement("p");cap.className="bl-lb-caption";box.appendChild(cap);var cr=document.createElement("p");cr.className="bl-lb-credit";box.appendChild(cr);
var x=btn("bl-lb-close","Close","×",close);box.appendChild(x);
if(all.length>1){box.appendChild(btn("bl-lb-prev","Previous image","‹",function(){show(at-1);}));box.appendChild(btn("bl-lb-next","Next image","›",function(){show(at+1);}));}
box.addEventListener("click",function(e){if(e.target!==box.querySelector("img"))close();});
document.body.appendChild(box);document.addEventListener("keydown",key,true);show(n);x.focus();}
all.forEach(function(e,n){e.addEventListener("click",function(ev){if(ev.metaKey||ev.ctrlKey||ev.shiftKey)return;ev.preventDefault();open(n);});});
})();
document.querySelectorAll(".markdown blockquote").forEach(function(q){var t=q.textContent||"",h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}var u=h>>>0;q.style.setProperty("--comment-hue",String(u%360));if(!q.matches(".comment,:has(>.comment)"))return;q.style.setProperty("--comment-tilt",((((u>>>9)%321)-160)/100)+"deg");q.style.setProperty("--comment-sat",(45+(u>>>15)%35)+"%");q.style.setProperty("--comment-alpha",(0.12+((u>>>21)%11)/100).toFixed(2));});
var bqs=[];document.querySelectorAll(".markdown blockquote").forEach(function(q){
if(q.parentNode.closest&&q.parentNode.closest("blockquote"))return;
bqs.push({q:q,b:null});});
function clampQuotes(){var tall=bqs.filter(function(e){return !e.b&&e.q.scrollHeight>220;});
tall.forEach(function(e){var q=e.q,b=e.b=document.createElement("button");b.type="button";b.className="bq-toggle";b.textContent="Show more";b.setAttribute("aria-expanded","false");
q.classList.add("bq-clamped");q.parentNode.insertBefore(b,q.nextSibling);
b.addEventListener("click",function(){var open=q.classList.toggle("bq-clamped")===false;b.textContent=open?"Show less":"Show more";b.setAttribute("aria-expanded",open?"true":"false");});});}
clampQuotes();window.addEventListener("load",clampQuotes);
document.querySelectorAll("button.yt-play[data-yt]").forEach(function(b){b.addEventListener("click",function(){
var f=document.createElement("iframe");f.src=b.getAttribute("data-yt");f.title="YouTube video";
f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";
b.parentNode.replaceChild(f,b);
});});
var input=document.querySelector(".bl-search input");
var box=document.querySelector(".bl-results");
if(!input||!box)return;
var pagefind=null,loading=null,timer=null,want=false;
function links(){return Array.prototype.slice.call(box.querySelectorAll("a"));}
function goFirst(){var l=links();if(want&&l.length){want=false;l[0].focus();}}
function note(text){box.hidden=false;box.textContent="";var p=document.createElement("div");p.className="bl-note";p.textContent=text;box.appendChild(p);}
function load(){
if(!loading){loading=import(new URL("pagefind/pagefind.js",root).href).then(function(m){pagefind=m;return m;}).catch(function(){
loading=null;note("Search isn\u2019t available here. It needs the site to be served from a web server (it can\u2019t run from a file opened on this computer).");return null;});}
return loading;
}
async function run(){
var q=input.value.trim();
if(!q){box.hidden=true;want=false;return;}
var pf=await load();
if(!pf){want=false;return;}
var found=await pf.search(q);
var shown=await Promise.all(found.results.slice(0,8).map(function(r){return r.data();}));
if(input.value.trim()!==q)return;
box.textContent="";
if(!shown.length){want=false;note("Nothing found.");return;}
shown.forEach(function(d){
var a=document.createElement("a");
a.href=new URL(d.url.replace(/^\//,""),root).href;
var t=document.createElement("strong");t.textContent=(d.meta&&d.meta.title)||d.url;a.appendChild(t);
var s=document.createElement("small");s.innerHTML=d.excerpt;a.appendChild(s);
box.appendChild(a);
});
box.hidden=false;
goFirst();
}
function words(){
var parts=location.pathname.split("/").filter(Boolean);var last=parts[parts.length-1]||"";
try{last=decodeURIComponent(last);}catch(e){}
return last.replace(/\.[a-z0-9]{1,5}$/i,"").replace(/[-_+]+/g," ").replace(/\s+/g," ").trim();
}
if(document.documentElement.hasAttribute("data-not-found")){var w=words();if(w){input.value=w;run();}}
input.addEventListener("focus",function(){load();});
input.addEventListener("input",function(){clearTimeout(timer);timer=setTimeout(function(){timer=null;run();},150);});
input.addEventListener("keydown",function(e){
if(e.key==="Escape"){box.hidden=true;want=false;}
else if(e.key==="Enter"){e.preventDefault();if(!input.value.trim())return;want=true;if(links().length&&!timer){goFirst();}else{clearTimeout(timer);timer=null;run();}}
else if(e.key==="ArrowDown"&&!box.hidden&&links().length){e.preventDefault();want=true;goFirst();}
});
input.addEventListener("input",function(){want=false;});
box.addEventListener("keydown",function(e){
var l=links(),i=l.indexOf(document.activeElement);if(i<0)return;
if(e.key==="Escape"){e.preventDefault();box.hidden=true;input.focus();}
else if(e.key==="ArrowDown"||(e.key==="Tab"&&!e.shiftKey&&i<l.length-1)){e.preventDefault();if(i<l.length-1)l[i+1].focus();}
else if(e.key==="ArrowUp"||(e.key==="Tab"&&e.shiftKey)){e.preventDefault();if(i>0)l[i-1].focus();else input.focus();}
});
document.addEventListener("click",function(e){if(!e.target.closest||!e.target.closest(".bl-search"))box.hidden=true;});
})();
