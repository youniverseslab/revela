/* Revela · utilidades: selectores, colores, azar con semilla y avisos */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const uid=()=>Math.random().toString(36).slice(2,10);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PREV=1400;
function mk(w,h){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c}
function rr(x,a,b,w,h,r){r=Math.max(0,Math.min(r,w/2,h/2));x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
const hexRgb=h=>{const n=parseInt((h||'#000000').slice(1,7),16);return[n>>16&255,n>>8&255,n&255]};
const hexA=(h,a)=>{const[r,g,b]=hexRgb(h);return `rgba(${r},${g},${b},${a})`};
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=s=>[...String(s)].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);
function hue2(p,q,t){if(t<0)t+=1;if(t>1)t-=1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p}
function rgbHsl([r,g,b]){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=(mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4)*60}return[h,s,l]}
function hslHex(h,s,l){h=((h%360)+360)%360/360;s=Math.max(0,Math.min(1,s));l=Math.max(0,Math.min(1,l));const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;return'#'+[h+1/3,h,h-1/3].map(t=>Math.round(hue2(p,q,t)*255).toString(16).padStart(2,'0')).join('')}
const vivid=h=>{const[a,s,l]=rgbHsl(hexRgb(h));return hslHex(a,Math.max(s,.7),Math.min(.6,Math.max(.48,l)))};
const shade=(h,k)=>{const[a,s,l]=rgbHsl(hexRgb(h));return hslHex(a,s,l+k)};
const onC=h=>{const[r,g,b]=hexRgb(h);return .299*r+.587*g+.114*b>150?'#141414':'#ffffff'};
function defDate(){const t=new Date();return `'${String(t.getFullYear()).slice(2)} ${t.getMonth()+1} ${t.getDate()}`}
let toastT=0;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)}

