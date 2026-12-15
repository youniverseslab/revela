/* Revela · estado: imágenes, documentos y capas */
/* ---------- estado ---------- */
const IMGS={};let DOCS=[],ci=0,TAB='estilos',LCAT='rap',HBI=0,CH='m',before=false;
const EXP={fmt:'jpg',q:92,size:'max',withRatio:false};
const cur=()=>DOCS[ci];
const selL=d=>d&&d.layers.find(L=>L.id===d.sel);
const imgL=d=>d&&(d.layers.find(L=>L.id===d.sel&&L.type==='image')||d.layers.find(L=>L.type==='image'));
function addSrc(el,name){const id=uid(),w=el.naturalWidth||el.width,h=el.naturalHeight||el.height,sc=m=>Math.min(1,m/Math.max(w,h));
 const p=mk(w*sc(1600),h*sc(1600));p.getContext('2d').drawImage(el,0,0,p.width,p.height);
 const sm=mk(w*sc(480),h*sc(480));sm.getContext('2d').drawImage(p,0,0,sm.width,sm.height);
 const t=mk(120,120),s=Math.min(w,h);t.getContext('2d').drawImage(el,(w-s)/2,(h-s)/2,s,s,0,0,120,120);
 IMGS[id]={id,full:el,prev:p,small:sm,w,h,name,thumb:t.toDataURL('image/jpeg',.8)};return id}
function imgLayer(id){return{id:uid(),type:'image',img:id,cx:.5,cy:.5,scale:1,rot:0,flip:false,fit:'cover',opacity:1,blend:'source-over',vis:true,fx:true}}
function newDoc(id){const im=IMGS[id],L=imgLayer(id);return{id:uid(),name:im.name,origR:im.w/im.h,ratio:'orig',cw:4,ch:5,bg:'#ffffff',adj:{...ADJ0},wh:WH0(),curve:CURVE0(),hsl:HSL0(),duo:{...DUO0},look:'none',lookAmt:100,fx:{...FX0},frame:{type:'none',color:'#ffffff',back:'#e7e3db',caption:''},layers:[L],sel:L.id,hist:[],fut:[]}}
function T(text,o={}){const L={id:uid(),type:'text',text,font:'Inter',italic:false,size:60,color:'#ffffff',align:'center',x:.5,y:.5,rot:0,ls:0,lh:1.1,upper:false,hollow:false,shadow:0,stroke:0,strokeColor:'#000000',bg:false,bgColor:'#ffffff',opacity:1,blend:'source-over',vis:true,...o};if(o.weight==null)L.weight=fontW(L.font);return L}
function S(o={}){return{id:uid(),type:'shape',kind:'rect',x:.5,y:.5,w:.4,h:.2,color:'#000000',dir:'down',radius:0,line:8,pts:16,rot:0,opacity:1,blend:'source-over',vis:true,...o}}

