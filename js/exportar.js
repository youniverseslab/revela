/* Revela · exportar (JPG, PNG, WebP y .zip) */
/* ---------- exportar ---------- */
let DL=null;try{window.claude?.use?.('downloads')?.then(n=>{DL=n},()=>{})}catch{}
async function saveBlob(blob,name){if(DL){try{await DL.save({filename:name,data:blob});return true}catch(e){if(e?.code==='declined'){toast('Descarga cancelada');return false}if(e?.code==='rate_limited'){toast('Espera un momento y vuelve a intentarlo');return false}}}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);return true}
const MIME={jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
const toBlob=c=>new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('el navegador no pudo crear la imagen')),MIME[EXP.fmt],EXP.q/100));
const fname=d=>((d.name||'foto').replace(/[^\p{L}\p{N} _.-]+/gu,'').trim()||'foto')+'-revela.'+EXP.fmt;
const fontsFor=d=>Promise.all(d.layers.filter(L=>L.type==='text').map(L=>document.fonts.load(fontStr(L,40))).concat(document.fonts.load('40px VT323'),document.fonts.load('600 40px Caveat'))).catch(()=>{});
function busy(m){const b=$('#busy');b.hidden=!m;if(m)b.textContent=m}
async function zipLib(){if(window.JSZip)return window.JSZip;await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});return window.JSZip}
async function doExport(all){const list=all?DOCS:[cur()].filter(Boolean);if(!list.length){toast('Abre una foto primero');return}
 try{const out=[];for(let i=0;i<list.length;i++){busy(list.length>1?`Procesando ${i+1} de ${list.length}…`:'Procesando a tamaño completo…');await new Promise(r=>setTimeout(r,40));const d=list[i];await fontsFor(d);out.push([fname(d),await toBlob(render(d,{scale:expScale(d),full:true}))])}
  busy('');let ok;if(out.length===1)ok=await saveBlob(out[0][1],out[0][0]);
  else{let Z=null;try{Z=await zipLib()}catch{}if(Z){busy('Comprimiendo…');const z=new Z(),used=new Set();for(let[n,b]of out){let m=n,i=2;while(used.has(m))m=n.replace(/(\.\w+)$/,`-${i++}$1`);used.add(m);z.file(m,b)}const zb=await z.generateAsync({type:'blob'});busy('');ok=await saveBlob(zb,'revela-fotos.zip')}else{for(const[n,b]of out)ok=await saveBlob(b,n)}}
  if(ok)toast(out.length>1?`${out.length} fotos exportadas`:'Foto exportada')}catch(e){toast('No se pudo exportar: '+(e?.message||e))}busy('')}

