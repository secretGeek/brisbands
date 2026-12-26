(function(){
var el=document.querySelector(".vibe-decor");if(!el)return;
/* Pieces carry data-src, not src: only the ones that are on screen (not display:none at this width) fetch their picture, and again after a resize or turn. */
var tm;function reveal(){var a=el.querySelectorAll("img[data-src]");for(var i=0;i<a.length;i++){var m=a[i];if(!m.getAttribute("src")&&m.getClientRects().length)m.src=m.getAttribute("data-src")}}
function watch(){reveal();window.addEventListener("resize",function(){clearTimeout(tm);tm=setTimeout(reveal,150)})}
var calm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
var c;try{c=JSON.parse(el.getAttribute("data-config"));/* A page carries only its own base; the pools and ranges are the period's, in one file every page of it shares. */if(!c.zones){var sh=window.__vibeDecor&&window.__vibeDecor[el.getAttribute("data-period")];if(!sh)throw 0;var o={};for(var k in sh)o[k]=sh[k];o.base=c.base;c=o}}catch(e){watch();return}
var R=Math.random;if(calm){var sd=(+c.seed||0)>>>0;R=function(){sd=sd+1831565813|0;var t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var rg=function(a){return a[0]+R()*(a[1]-a[0])},pk=function(a){return a[Math.floor(R()*a.length)]},NS="http://www.w3.org/2000/svg";
var defs=el.querySelector("defs");if(defs)defs.innerHTML="";else{var sv=document.createElementNS(NS,"svg");sv.setAttribute("width","0");sv.setAttribute("height","0");sv.setAttribute("focusable","false");sv.style.position="absolute";defs=document.createElementNS(NS,"defs");sv.appendChild(defs);el.insertBefore(sv,el.firstChild)}
var SCALE=[[1100,1],[700,.7],[480,.5],[0,.34]],TIERS=[0,480,700,1100];
function sc(n,w){for(var i=0;i<SCALE.length;i++)if(w>=SCALE[i][0])return Math.round(n*SCALE[i][1]);return 0}
function tear(id,seed,t,fr){if(!defs)return;var s=t==="ragged"?14:t==="light"?5:0,f=document.createElementNS(NS,"filter");f.setAttribute("id",id);
f.innerHTML=(s?'<feTurbulence type="fractalNoise" baseFrequency="'+(t==="ragged"?.05:.035)+'" numOctaves="2" seed="'+seed+'" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="'+s+'" xChannelSelector="R" yChannelSelector="G" result="d"/>':'<feOffset in="SourceGraphic" result="d"/>')+(fr?'<feMorphology in="d" operator="dilate" radius="2" result="m"/><feFlood flood-color="#f7f3ea" result="c"/><feComposite in="c" in2="m" operator="in" result="f"/><feMerge><feMergeNode in="f"/><feMergeNode in="d"/></feMerge>':"");defs.appendChild(f)}
Object.keys(c.zones).forEach(function(z){var zone=el.querySelector(".vibe-z-"+z);if(!zone){zone=document.createElement("div");zone.className="vibe-zone vibe-z-"+z;el.appendChild(zone)}zone.innerHTML="";
var strip=/^(left|right|top|foot)$/.test(z),side=z==="left"||z==="right",pool=strip?(side?c.vertical:c.horizontal):c.scatter;if(!pool.length)return;
var n=Math.round(rg(c.zones[z]));for(var i=0;i<n;i++){var seed=Math.floor(R()*1e6),id="vibe-tear-"+seed,t=pk(c.torn),fl=[],b=rg(c.borderWidth),col="var(--vibe-"+pk(c.borderRoles)+")",sh=pk(c.shadows);
var along=strip?Math.min(1,Math.max(0,(i+.5)/n+(R()-.5)*.5/n)):R(),across=R(),rot=Math.round(rg(c.rotation)*10)/10;
if(t!=="none"||c.sticker){tear(id,seed,t,c.sticker);fl.push("url(#"+id+")")}
var f=c.filters;if(f.sepia)fl.push("sepia("+rg(f.sepia).toFixed(2)+")");if(f.saturate)fl.push("saturate("+rg(f.saturate).toFixed(2)+")");if(f.contrast)fl.push("contrast("+rg(f.contrast).toFixed(2)+")");if(f.hueRotate)fl.push("hue-rotate("+Math.round(rg(f.hueRotate))+"deg)");if(f.grayscale)fl.push("grayscale("+rg(f.grayscale).toFixed(2)+")");
if(b>.05)fl.push("drop-shadow("+b+"px 0 0 "+col+")","drop-shadow(-"+b+"px 0 0 "+col+")","drop-shadow(0 "+b+"px 0 "+col+")","drop-shadow(0 -"+b+"px 0 "+col+")");
if(sh!=="none")fl.push("drop-shadow(var(--vibe-sh-"+sh+") color-mix(in srgb, var(--vibe-shadow) 45%, transparent))");
var im=document.createElement("img");im.className="vibe-piece";im.alt="";im.setAttribute("aria-hidden","true");im.setAttribute("data-src",c.base+pk(pool));
var st=im.style;st.zIndex=(strip?1:20)+Math.floor(R()*9);st.filter=fl.join(" ")||"none";
if(side){st.top=along*100+"%";st.left=(across*30-15)+"%";st.width="100%";st.transform="translateY(-50%) rotate("+rot+"deg)"}
else if(strip){st.left=along*100+"%";st.top=(across*30-15)+"%";st.height="100%";st.transform="translateX(-50%) rotate("+rot+"deg)"}
else{st.left=along*100+"%";st.top=across*100+"%";st.width=Math.round(56+R()*64)+"px";st.transform="translate(-50%,-50%) rotate("+rot+"deg)";
for(var k=0;k<TIERS.length;k++)if(i<sc(n,TIERS[k])){im.setAttribute("data-mw",TIERS[k]);break}}
zone.appendChild(im)}});
watch();
})();
