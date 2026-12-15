/* Revela · eventos de los controles, acciones y atajos de teclado */
/* ---------- eventos ---------- */
let pending=false;
document.addEventListener('input',e=>{const el=e.target.closest('[data-b]');if(!el)return;const p=el.dataset.b;if(!pending&&p[0]!=='E'){save();upd();pending=true}let v=el.type==='checkbox'?el.checked:(el.type==='range'||el.type==='number')?+el.value:el.value;if(el.dataset.scale)v=v/+el.dataset.scale;setV(p,v);if(el.type==='range')outv(el);
 if(p==='L.font'||p==='L.italic'){const L=selL(cur());if(p==='L.font')L.weight=fontW(L.font);document.fonts.load(fontStr(L,40)).then(req,req)}
 if(p==='L.text'||p==='L.color'||p==='L.kind')renderLayers();if(p[0]==='E'||p.startsWith('frame')||p==='cw'||p==='ch')updExp();req()});
document.addEventListener('change',e=>{if(e.target.closest('[data-b]')){pending=false;if(e.target.dataset.b==='L.kind'){$('#tprops').dataset.k='';renderProps()}}});
document.addEventListener('dblclick',e=>{const row=e.target.closest('.row[data-def]');if(!row)return;const el=row.querySelector('input[type=range]');if(!el||el.disabled)return;save();setV(el.dataset.b,+row.dataset.def/(+el.dataset.scale||1));syncIn(row);upd();req()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)act(b.dataset.act,b.dataset.v)});
function act(a,v){const d=cur();
 if(a==='open'){$('#fileIn').click();return}if(a==='tab'){showTab(v);return}if(a==='undo'){undo();return}if(a==='redo'){redo();return}
 if(a==='export'){doExport(false);return}if(a==='exportAll'){doExport(true);return}
 if(a==='doc'){ci=+v;after();return}if(a==='docdel'){DOCS.splice(+v,1);if(ci>=+v&&ci>0)ci--;ci=Math.min(ci,Math.max(0,DOCS.length-1));after();return}
 if(a==='fmt'){EXP.fmt=v;marks();updExp();return}
 if(a==='lcat'){LCAT=v;marks();renderThumbs();return}
 if(a==='ch'){CH=v;marks();drawCurve();return}
 if(a==='hband'){HBI=+v;marks();renderHSL();return}
 if(a==='gen'){generate(null);return}
 if(a==='genvar'){if(LASTREC)generate(LASTREC);return}
 if(!d)return;const L=selL(d),I=imgL(d),[W,H]=docSize(d);
 switch(a){
  case'ratio':save();d.ratio=v;break;
  case'look':save();applyLook(d,v);break;
  case'tex':save();d.fx.tex=v;if(v!=='none'&&!d.fx.texAmt)d.fx.texAmt=60;break;
  case'frame':save();d.frame.type=v;d.frame.color=FRDEF[v];break;
  case'tpl':save();applyTpl(d,v);toast('Plantilla aplicada. Toca un texto para editarlo.');break;
  case'gapply':save();genDesign(d,GEN[+v]);LASTREC=GEN[+v];$('#bVar').hidden=false;toast('Diseño aplicado. Toca un texto para editarlo.');break;
  case'resetAdj':save();d.adj={...ADJ0};d.wh=WH0();d.curve=CURVE0();d.hsl=HSL0();d.duo={...DUO0};break;
  case'curveReset':save();d.curve[CH]=[[0,0],[255,255]];break;
  case'duo':{save();const[x1,x2]=v.split(',');d.duo={on:true,a:x1,b:x2,amt:d.duo?.amt||100};break}
  case'resetFx':save();d.fx={...FX0,dateText:d.fx.dateText};break;
  case'rot':if(!I)return;save();I.rot=((I.rot+ +v+180)%360+360)%360-180;break;
  case'flip':if(!I)return;save();I.flip=!I.flip;break;
  case'fit':if(!I)return;save();I.fit=v;I.scale=1;I.cx=.5;I.cy=.5;break;
  case'addText':{save();const t=T('Escribe aquí',{font:'Bebas Neue',size:110,shadow:30,y:.5});d.layers.push(t);d.sel=t.id;if(TAB!=='capas')showTab('texto');break}
  case'addShape':{save();const p=pal(d),k=v,s=k==='grad'?S({kind:'grad',w:1,h:.5,y:.75,opacity:.8}):k==='outline'?S({kind:'outline',w:.9,h:1-.1*W/H,color:'#ffffff',line:6}):k==='ellipse'?S({kind:'ellipse',w:.3,h:.3*W/H,color:p.acc}):k==='burst'?S({kind:'burst',w:.25,h:.25*W/H,color:vivid(p.acc),x:.78,y:.2}):k==='stripes'?S({kind:'stripes',w:1,h:.08,y:.9,color:vivid(p.acc),cols:[vivid(p.acc),shade(vivid(p.acc),.2),'#ffffff']}):k==='barcode'?S({kind:'barcode',w:.14,h:.1*W/H,x:.85,y:.88,color:'#111111'}):S({w:.5,h:.15,color:p.acc});d.layers.push(s);d.sel=s.id;break}
  case'addImgLayer':$('#fileLayer').click();return;
  case'lsel':d.sel=v;break;
  case'lvis':{save();const t=d.layers.find(o=>o.id===v);if(t)t.vis=!t.vis;break}
  case'lup':case'ldown':{if(!L)return;const i=d.layers.indexOf(L),j=a==='lup'?i+1:i-1;if(j<0||j>=d.layers.length)return;save();[d.layers[i],d.layers[j]]=[d.layers[j],d.layers[i]];break}
  case'ldup':{if(!L)return;save();const c=JSON.parse(JSON.stringify(L,(k,x)=>k[0]==='_'?undefined:x));c.id=uid();if(c.type==='image'){c.cx+=.03;c.cy+=.03}else{c.x+=.03;c.y+=.03}d.layers.splice(d.layers.indexOf(L)+1,0,c);d.sel=c.id;break}
  case'ldel':{if(!L)return;if(d.layers.length<2){toast('La foto necesita al menos una capa');return}save();d.layers.splice(d.layers.indexOf(L),1);d.sel=d.layers[d.layers.length-1].id;break}
  case'pal':if(!L||L.type==='image'){toast('Selecciona antes un texto o una forma');return}save();L.color=v;break;
  case'align':if(!L)return;save();L.align=v;break;
  case'applyAll':{if(DOCS.length<2){toast('Abre más fotos para editarlas en lote');return}const cl=o=>JSON.parse(JSON.stringify(o));DOCS.forEach(o=>{if(o===d)return;save(o);o.adj={...d.adj};o.curve=cl(d.curve);o.hsl=cl(d.hsl);o.wh=cl(d.wh||WH0());o.duo={...d.duo};o.look=d.look;o.lookAmt=d.lookAmt;o.fx={...d.fx};o.frame={...d.frame};if(EXP.withRatio){o.ratio=d.ratio;o.cw=d.cw;o.ch=d.ch}});toast(`Estilo aplicado a ${DOCS.length-1} foto${DOCS.length>2?'s':''}`);break}
 }
 after()}
addEventListener('keydown',e=>{const tg=e.target;if(tg.matches('textarea,input[type=text],input[type=number]'))return;const mod=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();
 if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if(mod&&k==='y'){e.preventDefault();redo();return}
 if(tg.matches('input,select'))return;const d=cur(),L=d&&selL(d);if(!L)return;
 if((e.key==='Delete'||e.key==='Backspace')&&L.type!=='image'){e.preventDefault();act('ldel');return}
 const st=e.shiftKey?.01:.002,mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(!mv)return;e.preventDefault();if(!wt)save();clearTimeout(wt);wt=setTimeout(()=>{wt=0;upd()},500);
 if(L.type==='image'){L.cx+=mv[0];L.cy+=mv[1]}else{L.x+=mv[0];L.y+=mv[1]}req()});

