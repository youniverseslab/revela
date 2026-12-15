/* Revela · capas: dibujo de fotos, textos y formas, y render completo */
/* ---------- capas ---------- */
function cached(L,im,P){if(L._ck===P.key&&L._cc&&L._ci===im.id)return L._cc;L._cc=develop(im.prev,P);L._ck=P.key;L._ci=im.id;return L._cc}
function drawImg(x,L,W,H,P,o,store){const im=IMGS[L.img];if(!im)return;const base=L.fit==='contain'?Math.min(W/im.w,H/im.h):Math.max(W/im.w,H/im.h),k=base*L.scale,dw=im.w*k,dh=im.h*k;let src;
 if(o.full){src=im.full;if(im.w>dw*1.05){const t=mk(Math.ceil(dw),Math.ceil(dh)),tx=t.getContext('2d');tx.imageSmoothingQuality='high';tx.drawImage(im.full,0,0,t.width,t.height);src=t}if(L.fx&&P)src=develop(src,P)}
 else if(o.thumb)src=L.fx&&P?develop(im.small,P):im.small;
 else src=L.fx&&P?cached(L,im,P):im.prev;
 x.translate(L.cx*W,L.cy*H);x.rotate(L.rot*Math.PI/180);if(L.flip)x.scale(-1,1);x.drawImage(src,-dw/2,-dh/2,dw,dh);
 if(store)L._bb={cx:L.cx*W,cy:L.cy*H,rot:L.rot,x0:-dw/2,y0:-dh/2,w:dw,h:dh}}
const fontStr=(L,fs)=>`${L.italic?'italic ':''}${L.weight||400} ${fs}px "${L.font}", sans-serif`;
function put(x,t,lx,ly,sp,m){if(!sp){m?x.strokeText(t,lx,ly):x.fillText(t,lx,ly);return}let p=lx;for(const ch of t){m?x.strokeText(ch,p,ly):x.fillText(ch,p,ly);p+=x.measureText(ch).width+sp}}
function drawText(x,L,W,H,store){const fs=L.size/1000*W;x.font=fontStr(L,fs);const sp=(L.ls||0)/100*fs,lines=(L.upper?L.text.toUpperCase():L.text).split('\n'),lh=fs*(L.lh||1.1);
 const ws=lines.map(t=>x.measureText(t).width+sp*Math.max(0,[...t].length-1)),mw=Math.max(1,...ws),th=lh*lines.length,pad=L.bg?fs*.35:0;
 const x0=L.align==='left'?0:L.align==='right'?-mw:-mw/2,y0=-th/2;
 x.translate(L.x*W,L.y*H);x.rotate((L.rot||0)*Math.PI/180);
 if(L.bg){x.fillStyle=L.bgColor;rr(x,x0-pad,y0-pad*.6,mw+pad*2,th+pad*1.2,Math.min(fs*.5,(th+pad*1.2)/2));x.fill()}
 x.textBaseline='middle';x.textAlign='left';x.lineJoin='round';
 if(L.shadow){x.shadowColor=`rgba(0,0,0,${.25+L.shadow/200})`;x.shadowBlur=fs*.12*L.shadow/50;x.shadowOffsetY=fs*.04*L.shadow/50}
 lines.forEach((t,i)=>{const lx=L.align==='left'?x0:L.align==='right'?-ws[i]:-ws[i]/2,ly=y0+lh*i+lh/2;
  if(L.hollow){x.lineWidth=fs*Math.max(L.stroke||0,1.2)/100;x.strokeStyle=L.color;put(x,t,lx,ly,sp,1);return}
  if(L.stroke){x.lineWidth=fs*L.stroke/100;x.strokeStyle=L.strokeColor;put(x,t,lx,ly,sp,1)}
  x.fillStyle=L.color;put(x,t,lx,ly,sp,0)});
 if(store)L._bb={cx:L.x*W,cy:L.y*H,rot:L.rot||0,x0:x0-pad,y0:y0-pad*.6,w:mw+pad*2,h:th+pad*1.2}}
function drawShape(x,L,W,H,store){const w=L.w*W,h=L.h*H;x.translate(L.x*W,L.y*H);x.rotate((L.rot||0)*Math.PI/180);const lw=Math.max(1,(L.line||8)/1000*W);
 switch(L.kind){
 case'grad':{const d=L.dir,A=d==='up'?[0,h/2,0,-h/2]:d==='right'?[-w/2,0,w/2,0]:d==='left'?[w/2,0,-w/2,0]:[0,-h/2,0,h/2],g=x.createLinearGradient(...A);g.addColorStop(0,hexA(L.color,0));g.addColorStop(1,hexA(L.color,1));x.fillStyle=g;x.fillRect(-w/2,-h/2,w,h);break}
 case'ellipse':x.fillStyle=L.color;x.beginPath();x.ellipse(0,0,w/2,h/2,0,0,6.2832);x.fill();break;
 case'ring':x.strokeStyle=L.color;x.lineWidth=lw;x.beginPath();x.ellipse(0,0,Math.max(1,w/2-lw/2),Math.max(1,h/2-lw/2),0,0,6.2832);x.stroke();break;
 case'outline':x.strokeStyle=L.color;x.lineWidth=lw;rr(x,-w/2+lw/2,-h/2+lw/2,w-lw,h-lw,(L.radius||0)/100*Math.min(w,h)/2);x.stroke();break;
 case'burst':{const n=L.pts||16;x.fillStyle=L.color;x.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,k=i%2?.8:1;x.lineTo(Math.cos(a)*w/2*k,Math.sin(a)*h/2*k)}x.closePath();x.fill();break}
 case'barcode':{x.fillStyle='#ffffff';x.fillRect(-w/2,-h/2,w,h);const r=rng(hash(L.id)),pd=w*.08;x.fillStyle=L.color;let px=-w/2+pd;while(px<w/2-pd){const bw=w*(.008+r()*.018);if(r()<.6)x.fillRect(px,-h/2+h*.1,Math.min(bw,w/2-pd-px),h*.62);px+=bw+w*.01}x.font=`${h*.15}px "Space Mono", monospace`;x.textAlign='center';x.textBaseline='bottom';x.fillText('8 412345 678905',0,h/2-h*.04);break}
 case'stripes':{const cs=[L.color,...(L.cols||[]).slice(1)],n=cs.length,bh=h/(n*1.35-.35);cs.forEach((cl,i)=>{x.fillStyle=cl;x.fillRect(-w/2,-h/2+i*bh*1.35,w,bh)});break}
 default:x.fillStyle=L.color;rr(x,-w/2,-h/2,w,h,(L.radius||0)/100*Math.min(w,h)/2);x.fill()}
 if(store)L._bb={cx:L.x*W,cy:L.y*H,rot:L.rot||0,x0:-w/2,y0:-h/2,w,h}}
function render(d,o={}){const s=o.scale||1,[W0,H0]=docSize(d),W=Math.round(W0*s),H=Math.round(H0*s),c=mk(W,H),x=c.getContext('2d'),store=s===1&&!o.full&&!o.thumb;x.imageSmoothingQuality='high';
 x.fillStyle=d.bg;x.fillRect(0,0,W,H);const P=o.raw?null:lookParams(d);
 for(const L of d.layers){if(!L.vis)continue;x.save();x.globalAlpha=L.opacity;x.globalCompositeOperation=L.blend||'source-over';
  if(L.type==='image')drawImg(x,L,W,H,P,o,store);else if(L.type==='text')drawText(x,L,W,H,store);else drawShape(x,L,W,H,store);x.restore()}
 if(o.raw)return c;overlays(x,d,W,H);return framed(c,d)}

