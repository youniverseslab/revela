/* Revela · lienzo: dibujo en pantalla y gestos */
/* ---------- lienzo ---------- */
const view=$('#view'),vx=view.getContext('2d');let geo={x:0,y:0},VK=1,raf=0;
function req(){if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}
function draw(){const d=cur(),st=$('#stage');$('#empty').hidden=!!d;view.hidden=!d;$('#dims').textContent='';if(!d)return;
 const comp=before?render(d,{raw:true}):render(d),[W,H]=docSize(d);geo=before?{x:0,y:0}:frameGeo(d.frame.type,W,H);
 const r=st.getBoundingClientRect(),pad=innerWidth<760?14:36,k=Math.max(.01,Math.min((r.width-pad*2)/comp.width,(r.height-pad*2)/comp.height));VK=k;
 const cw=comp.width*k,ch=comp.height*k,dpr=devicePixelRatio||1;view.width=Math.round(cw*dpr);view.height=Math.round(ch*dpr);view.style.width=cw+'px';view.style.height=ch+'px';
 vx.imageSmoothingQuality='high';vx.drawImage(comp,0,0,view.width,view.height);
 const L=selL(d);if(L&&L._bb&&!before&&!(L.type==='image'&&d.layers.length===1)){const b=L._bb,s=k*dpr;vx.save();vx.scale(s,s);vx.translate(geo.x+b.cx,geo.y+b.cy);vx.rotate(b.rot*Math.PI/180);vx.lineWidth=1.5/s;vx.setLineDash([6/s,4/s]);vx.strokeStyle='#ff5a36';vx.strokeRect(b.x0,b.y0,b.w,b.h);vx.restore()}
 $('#dims').textContent=before?'Original':`${comp.width} × ${comp.height}`}
function toDoc(e){const r=view.getBoundingClientRect();return{x:(e.clientX-r.left)/VK-geo.x,y:(e.clientY-r.top)/VK-geo.y}}
function hit(d,p){for(let i=d.layers.length-1;i>=0;i--){const L=d.layers[i],b=L._bb;if(!L.vis||!b)continue;const a=-b.rot*Math.PI/180,dx=p.x-b.cx,dy=p.y-b.cy,lx=dx*Math.cos(a)-dy*Math.sin(a),ly=dx*Math.sin(a)+dy*Math.cos(a);if(lx>=b.x0&&lx<=b.x0+b.w&&ly>=b.y0&&ly<=b.y0+b.h)return L}return null}
const PT=new Map();let drag=null,pinch=null;
view.addEventListener('pointerdown',e=>{const d=cur();if(!d)return;PT.set(e.pointerId,{x:e.clientX,y:e.clientY});view.setPointerCapture(e.pointerId);
 if(PT.size===2){const L=selL(d);drag=null;if(L){const[a,b]=[...PT.values()];pinch={d0:Math.hypot(a.x-b.x,a.y-b.y)||1,L,s0:L.type==='image'?L.scale:L.type==='text'?L.size:L.w,h0:L.h}}return}
 const p=toDoc(e),h=hit(d,p);if(h&&h.id!==d.sel){d.sel=h.id;renderLayers();renderProps();marks();syncIn($('#p-formato'));if(h.type!=='image'&&TAB!=='texto'&&TAB!=='capas')showTab('texto')}
 const L=selL(d);if(!L)return;save();upd();drag={sx:p.x,sy:p.y,L,o:{...L}};req()});
view.addEventListener('pointermove',e=>{if(!PT.has(e.pointerId))return;PT.set(e.pointerId,{x:e.clientX,y:e.clientY});const d=cur();
 if(pinch&&PT.size===2){const[a,b]=[...PT.values()],k=Math.hypot(a.x-b.x,a.y-b.y)/pinch.d0,L=pinch.L;if(L.type==='image')L.scale=Math.max(.2,Math.min(4,pinch.s0*k));else if(L.type==='text')L.size=Math.max(10,Math.min(600,pinch.s0*k));else{L.w=pinch.s0*k;L.h=pinch.h0*k}req();return}
 if(!drag)return;const p=toDoc(e),[W,H]=docSize(d),dx=(p.x-drag.sx)/W,dy=(p.y-drag.sy)/H,L=drag.L;
 if(L.type==='image'){L.cx=drag.o.cx+dx;L.cy=drag.o.cy+dy}else{let nx=drag.o.x+dx,ny=drag.o.y+dy;if(L.align==='center'||L.type==='shape'){if(Math.abs(nx-.5)<.012)nx=.5}if(Math.abs(ny-.5)<.012)ny=.5;L.x=nx;L.y=ny}req()});
const pend=e=>{PT.delete(e.pointerId);if(PT.size<2)pinch=null;if(!PT.size){drag=null;syncIn(document)}};
view.addEventListener('pointerup',pend);view.addEventListener('pointercancel',pend);
let wt=0;view.addEventListener('wheel',e=>{const d=cur(),L=d&&selL(d);if(!L)return;e.preventDefault();if(!wt)save();clearTimeout(wt);wt=setTimeout(()=>{wt=0;syncIn(document);upd()},400);const k=Math.exp(-e.deltaY*.0015);
 if(L.type==='image')L.scale=Math.max(.2,Math.min(4,L.scale*k));else if(L.type==='text')L.size=Math.max(10,Math.min(600,L.size*k));else{L.w*=k;L.h*=k}req()},{passive:false});
const bb=$('#bBefore');bb.addEventListener('pointerdown',()=>{before=true;req()});['pointerup','pointerleave','pointercancel'].forEach(ev=>bb.addEventListener(ev,()=>{if(before){before=false;req()}}));

