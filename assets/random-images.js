(function(){
var COUNT=24,STRIP=12,loading=null;
function enc(p){return p.split("/").map(encodeURIComponent).join("/");}
function rows(root){if(!loading)loading=fetch(root+"assets/random-images.json").then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();});return loading;}
function pick(all,n){var a=all.slice(),i,j,t;
for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}
var seen={},out=[];for(i=0;i<a.length&&out.length<n;i++){var k=a[i][0].toLowerCase();if(seen[k])continue;seen[k]=1;out.push(a[i]);}return out;}
function img(root,r,cls){var i=document.createElement("img");i.loading="lazy";i.decoding="async";i.alt=r[1];i.src=root+"attachments/"+enc(r[0]);
i.addEventListener("load",function(){i.classList.add("is-loaded");});if(cls)i.className=cls;return i;}
function link(root,path,child){var a=document.createElement("a");a.href=root+enc(path);a.appendChild(child);return a;}
function fillPage(box){var root=box.getAttribute("data-root")||"";
return rows(root).then(function(all){box.textContent="";
if(!all.length){box.textContent="No images yet.";return;}
pick(all,COUNT).forEach(function(r){var f=document.createElement("figure");
f.appendChild(link(root,r[2],img(root,r)));
var c=document.createElement("figcaption");var a=document.createElement("a");a.href=root+enc(r[2]);a.textContent=r[1];c.appendChild(a);f.appendChild(c);box.appendChild(f);});
}).catch(function(){box.textContent="The images couldn\u2019t be loaded. This page needs the site to be served from a web server.";});}
function fillStrip(box){var root=box.getAttribute("data-root")||"",page=box.getAttribute("data-page");
return rows(root).then(function(all){box.textContent="";
pick(all,STRIP).forEach(function(r){box.appendChild(link(root,page,img(root,r)));});
}).catch(function(){});}
var page=document.querySelector("[data-random-images]");
if(page){fillPage(page);var b=document.querySelector("[data-shuffle]");if(b)b.addEventListener("click",function(){fillPage(page);});}
var strip=document.querySelector("[data-random-strip]");
if(strip){var go=function(){fillStrip(strip);};
if("IntersectionObserver" in window){var io=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){io.disconnect();go();}},{rootMargin:"200px"});io.observe(strip);}
else window.addEventListener("load",go);}
})();
