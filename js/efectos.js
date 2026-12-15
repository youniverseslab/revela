/* Revela · efectos: grano, resplandor, fugas, viñeta y demás capas superpuestas */
/* ---------- efectos ---------- */
function downblur(src,k){let c=src;const W=src.width,H=src.height;while(c.width>W/k&&c.width>6){const t=mk(c.width/2,c.height/2);t.getContext('2d').drawImage(c,0,0,t.width,t.height);c=t}while(c.width*2<W){const t=mk(c.width*2,c.height*2),tx=t.getContext('2d');tx.imageSmoothingQuality='high';tx.drawImage(c,0,0,t.width,t.height);c=t}const o=mk(W,H),ox=o.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(c,0,0,W,H);return o}
function glow(x,W,H,amt,hal){const s=mk(W/6,H/6),sx=s.getContext('2d',{willReadFrequently:true});sx.drawImage(x.canvas,0,0,s.width,s.height);const id=sx.getImageData(0,0,s.width,s.height),a=id.data;
 for(let i=0;i<a.length;i+=4){const l=(.299*a[i]+.587*a[i+1]+.114*a[i+2])/255,v=Math.max(0,(l-.62)/.38);if(hal){a[i]=255*v;a[i+1]=70*v;a[i+2]=35*v}else{a[i]*=v;a[i+1]*=v;a[i+2]*=v}}sx.putImageData(id,0,0);
 const b=downblur(s,hal?3:5);x.save();x.globalCompositeOperation='screen';x.globalAlpha=Math.min(1,amt);x.drawImage(b,0,0,W,H);if(amt>.6){x.globalAlpha=amt-.6;x.drawImage(b,0,0,W,H)}x.restore()}
function lensBlur(x,W,H,amt){const b=downblur(x.canvas,10),mx=b.getContext('2d');mx.globalCompositeOperation='destination-in';const g=mx.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.hypot(W,H)/2);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,1)');mx.fillStyle=g;mx.fillRect(0,0,W,H);x.save();x.globalAlpha=amt;x.drawImage(b,0,0);x.restore()}
function leak(x,W,H,a){const m=Math.max(W,H);x.save();x.globalCompositeOperation='screen';const g=x.createRadialGradient(W*1.02,H*.25,0,W*1.02,H*.25,m*.6);g.addColorStop(0,`rgba(255,120,40,${a})`);g.addColorStop(.4,`rgba(255,60,30,${a*.5})`);g.addColorStop(1,'rgba(255,0,0,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const g2=x.createRadialGradient(-W*.05,H*.95,0,-W*.05,H*.95,m*.45);g2.addColorStop(0,`rgba(255,200,90,${a*.8})`);g2.addColorStop(1,'rgba(255,150,0,0)');x.fillStyle=g2;x.fillRect(0,0,W,H);x.restore()}
function overlays(x,d,W,H){const f=d.fx;
 if(f.chroma>0){const n=Math.max(1,Math.round(f.chroma/100*W*.006)),id=x.getImageData(0,0,W,H),a=id.data,o=new Uint8ClampedArray(a);for(let y=0;y<H;y++){const r=y*W;for(let i=0;i<W;i++){const p=(r+i)*4;a[p]=o[(r+Math.min(W-1,i+n))*4];a[p+2]=o[(r+Math.max(0,i-n))*4+2]}}x.putImageData(id,0,0)}
 if(f.lens>0)lensBlur(x,W,H,f.lens/100);
 if(f.bloom>0)glow(x,W,H,f.bloom/100,false);
 if(f.hal>0)glow(x,W,H,f.hal/100,true);
 if(f.tex&&f.tex!=='none'&&TEX[f.tex]){if(f.tex==='semitono')halftone(x,W,H,f.texAmt/100);else{x.save();x.globalAlpha=f.texAmt/100;x.globalCompositeOperation=TEX[f.tex][1];x.drawImage(texture(f.tex,W,H),0,0);x.restore()}}
 if(f.leak>0)leak(x,W,H,f.leak/100);
 if(f.scan>0){x.save();x.globalAlpha=f.scan/100*.35;x.fillStyle='#000';const st=Math.max(1,Math.round(H/360));for(let y=0;y<H;y+=st*2)x.fillRect(0,y,W,st);x.restore()}
 if(f.vig){const v=f.vig/100,c=v>0?'0,0,0':'255,255,255',g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.25,W/2,H/2,Math.hypot(W,H)/2);g.addColorStop(0,`rgba(${c},0)`);g.addColorStop(1,`rgba(${c},${Math.abs(v)*.85})`);x.save();x.fillStyle=g;x.fillRect(0,0,W,H);x.restore()}
 if(f.grain>0){const p=x.createPattern(grainTile(),'repeat');p.setTransform(new DOMMatrix().scale((f.grainSize||1)*W/PREV));x.save();x.globalCompositeOperation='overlay';x.globalAlpha=Math.min(1,f.grain/100);x.fillStyle=p;x.fillRect(0,0,W,H);x.restore()}
 if(+f.bars>0&&W/H<+f.bars){const bh=Math.round((H-W/+f.bars)/2);x.fillStyle='#000';x.fillRect(0,0,W,bh);x.fillRect(0,H-bh,W,bh)}
 if(f.date){const fs=Math.round(H*.055);x.save();x.font=`${fs}px VT323, monospace`;x.textAlign='right';x.textBaseline='bottom';x.fillStyle='#ffa53a';x.shadowColor='rgba(255,120,20,.85)';x.shadowBlur=fs*.3;x.fillText(f.dateText||defDate(),W-fs*.8,H-fs*.6);x.restore()}}

