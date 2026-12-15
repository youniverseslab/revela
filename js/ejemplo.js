/* Revela · foto de ejemplo dibujada por código */
/* ---------- foto de ejemplo ---------- */
function sample(){const W=1500,H=1000,c=mk(W,H),x=c.getContext('2d'),r=rng(3),hz=H*.62;
 let g=x.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#24305e');g.addColorStop(.45,'#a8577e');g.addColorStop(.8,'#f38b5c');g.addColorStop(1,'#ffd29a');x.fillStyle=g;x.fillRect(0,0,W,hz);
 for(let i=0;i<14;i++){x.fillStyle=`rgba(255,${170+r()*40|0},${150+r()*40|0},${.12+r()*.15})`;x.beginPath();x.ellipse(r()*W,H*(.1+r()*.35),80+r()*260,6+r()*16,0,0,6.29);x.fill()}
 const sx=W*.6,sy=H*.55;g=x.createRadialGradient(sx,sy,0,sx,sy,W*.38);g.addColorStop(0,'rgba(255,230,170,.95)');g.addColorStop(1,'rgba(255,200,140,0)');x.fillStyle=g;x.fillRect(0,0,W,hz);x.fillStyle='#fff3cf';x.beginPath();x.arc(sx,sy,H*.065,0,6.29);x.fill();
 [['#7a557f',.5,60,.004],['#4d3763',.53,90,.006],['#2a2042',.585,70,.009]].forEach(([col,by,am,f],j)=>{x.fillStyle=col;x.beginPath();x.moveTo(0,hz);const ph=r()*9;for(let px=0;px<=W;px+=8){const y=H*by-(Math.sin(px*f+ph)*am+Math.sin(px*f*2.7+ph*2)*am*.35+(j===0?Math.max(0,140-Math.abs(px-W*.25)*.4):0));x.lineTo(px,Math.min(hz,y))}x.lineTo(W,hz);x.fill()});
 g=x.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#5a3a5e');g.addColorStop(1,'#120f24');x.fillStyle=g;x.fillRect(0,hz,W,H-hz);
 for(let i=0;i<220;i++){const y=hz+Math.pow(r(),1.4)*(H-hz),t=(y-hz)/(H-hz),sp=60+t*360;x.fillStyle=`rgba(255,${200+r()*40|0},${140+r()*40|0},${(.5-t*.35)*r()})`;x.fillRect(sx+(r()-.5)*sp*2,y,20+r()*80*(1-t*.5),2+t*4)}
 const id=x.getImageData(0,0,W,H),a=id.data;for(let i=0;i<a.length;i+=4){const n=(r()-.5)*14;a[i]+=n;a[i+1]+=n;a[i+2]+=n}x.putImageData(id,0,0);return c}

