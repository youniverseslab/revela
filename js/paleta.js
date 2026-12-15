/* Revela · paleta de colores sacada de la foto */
/* ---------- paleta ---------- */
const DEFPAL={list:['#ff5a36','#1b1a18','#f4efe6'],acc:'#ff5a36',dark:'#141414',light:'#fff6ea',on:'#ffffff',deep:'#8a2a12'};
function palette(im){if(im.pal)return im.pal;const c=mk(48,48),x=c.getContext('2d');x.drawImage(im.small,0,0,48,48);const a=x.getImageData(0,0,48,48).data,b={};
 for(let i=0;i<a.length;i+=4){const k=(a[i]>>5)+','+(a[i+1]>>5)+','+(a[i+2]>>5),o=b[k]||(b[k]={n:0,r:0,g:0,b:0});o.n++;o.r+=a[i];o.g+=a[i+1];o.b+=a[i+2]}
 const cols=Object.values(b).sort((p,q)=>q.n-p.n).map(o=>[o.r/o.n,o.g/o.n,o.b/o.n]),out=[];
 for(const c of cols){if(out.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1],o[2]-c[2])>60))out.push(c);if(out.length>=6)break}
 const hex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join(''),lum=c=>.299*c[0]+.587*c[1]+.114*c[2],sat=c=>{const mx=Math.max(...c),mn=Math.min(...c);return mx?(mx-mn)/mx:0};
 let acc=cols.slice(0,40).sort((p,q)=>sat(q)*(lum(q)>70?1:.3)-sat(p)*(lum(p)>70?1:.3))[0]||[255,90,54];if(sat(acc)<.3)acc=[255,90,54];
 const dk=[...out].sort((p,q)=>lum(p)-lum(q))[0]||[20,20,20];
 return im.pal={list:out.map(hex),acc:hex(acc),dark:hex(dk.map(v=>v*.45)),light:'#fff6ea',on:lum(acc)>150?'#141414':'#ffffff',deep:hex(acc.map(v=>v*.5))}}
const pal=d=>{const L=imgL(d),im=L&&IMGS[L.img];return im?palette(im):DEFPAL};

