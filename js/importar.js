/* Revela · importar fotos (abrir, soltar y pegar) */
/* ---------- importar ---------- */
function loadImg(f){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)})}
async function loadFiles(files,asLayer){const fs=[...files].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name));if(!fs.length){toast('No encontré imágenes en lo que soltaste');return}
 if(!asLayer&&DOCS.length===1&&DOCS[0].isSample){DOCS=[];ci=0}
 let n=0;for(const f of fs){try{const el=await loadImg(f),id=addSrc(el,f.name.replace(/\.[^.]+$/,''));const d=cur();
  if(asLayer&&d){save();const L=imgLayer(id);L.fit='contain';L.scale=.6;d.layers.push(L);d.sel=L.id}else{DOCS.push(newDoc(id));ci=DOCS.length-1}n++}catch{toast(`No se pudo abrir ${f.name} (formato no compatible)`)}}
 if(n)toast(asLayer?'Imagen añadida como capa':`${n} foto${n>1?'s':''} abierta${n>1?'s':''}`);after()}
$('#fileIn').addEventListener('change',e=>{loadFiles(e.target.files,false);e.target.value=''});
$('#fileLayer').addEventListener('change',e=>{loadFiles(e.target.files,true);e.target.value=''});
let dn=0;const hasF=e=>[...(e.dataTransfer?.types||[])].includes('Files');
addEventListener('dragenter',e=>{if(!hasF(e))return;e.preventDefault();dn++;$('#drop').hidden=false});
addEventListener('dragleave',e=>{if(!hasF(e))return;if(--dn<=0){dn=0;$('#drop').hidden=true}});
addEventListener('dragover',e=>{if(!hasF(e))return;e.preventDefault();$$('#drop div').forEach(z=>z.classList.toggle('hv',z.contains(e.target)))});
addEventListener('drop',e=>{if(!hasF(e))return;e.preventDefault();dn=0;$('#drop').hidden=true;const z=e.target.closest&&e.target.closest('[data-zone]');loadFiles(e.dataTransfer.files,z?.dataset.zone==='layer')});
addEventListener('paste',e=>{const fs=[...(e.clipboardData?.files||[])];if(fs.length)loadFiles(fs,false)});

