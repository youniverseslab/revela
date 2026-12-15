/* Revela · revelado: motor de color (LUT, curvas, HSL, duotono) */
/* ---------- revelado ---------- */
function docSize(d){const R=d.ratio==='orig'?d.origR:d.ratio==='custom'?(d.cw>0&&d.ch>0?d.cw/d.ch:1):RAT[d.ratio]||1;return R>=1?[PREV,Math.round(PREV/R)]:[Math.round(PREV*R),PREV]}
const isId=p=>!p||p.length===2&&p[0][0]===0&&p[0][1]===0&&p[1][0]===255&&p[1][1]===255;
function curveLUT(pts){const p=[...pts].sort((a,b)=>a[0]-b[0]),n=p.length,o=new Float32Array(256);if(n<2){for(let i=0;i<256;i++)o[i]=i;return o}
 const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),d=[],m=[];for(let i=0;i<n-1;i++)d.push((ys[i+1]-ys[i])/((xs[i+1]-xs[i])||1));
 m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:(d[i-1]+d[i])/2;
 for(let i=0;i<n-1;i++){if(!d[i]){m[i]=m[i+1]=0;continue}const a=m[i]/d[i],b=m[i+1]/d[i],s=a*a+b*b;if(s>9){const t=3/Math.sqrt(s);m[i]=t*a*d[i];m[i+1]=t*b*d[i]}}
 let k=0;for(let x=0;x<256;x++){if(x<=xs[0]){o[x]=ys[0];continue}if(x>=xs[n-1]){o[x]=ys[n-1];continue}while(x>xs[k+1])k++;const h=xs[k+1]-xs[k]||1,t=(x-xs[k])/h,t2=t*t,t3=t2*t;o[x]=Math.max(0,Math.min(255,(2*t3-3*t2+1)*ys[k]+(t3-2*t2+t)*h*m[k]+(-2*t3+3*t2)*ys[k+1]+(t3-t2)*h*m[k+1]))}
 return o}
function lookParams(d){const lk=LOOKS[d.look]||LOOKS.none,p=lk.p||{},a=(d.lookAmt??100)/100,P={};
 for(const k in ADJ0)P[k]=(d.adj?.[k]||0)+(p[k]||0)*a;
 P.lift=(p.lift||[0,0,0]).map(v=>v*a);P.gain=(p.gain||[1,1,1]).map(v=>1+(v-1)*a);
 P.split=p.split?{s:p.split.s||[128,128,128],sa:(p.split.sa||0)*a,h:p.split.h||[128,128,128],ha:(p.split.ha||0)*a}:null;
 P.lc=p.curve||null;P.lca=a;const uc=d.curve;P.uc=uc&&['m','r','g','b'].some(k=>!isId(uc[k]))?uc:null;
 const hs=HSL0();let hz=false;for(let i=0;i<8;i++)for(let k=0;k<3;k++){hs[i][k]=(p.hsl?p.hsl[i][k]*a:0)+(+d.hsl?.[i]?.[k]||0);if(hs[i][k])hz=true}P.hsl=hz?hs:null;
 P.bw=p.bw||null;P.bwa=Math.min(1,a);P.mix=p.mix?p.mix.map((row,i)=>row.map((v,j)=>(i===j?1:0)+(v-(i===j?1:0))*a)):null;
 const WH=WH0();let wz=false;for(const k of ['s','m','h']){const a1=p.wheels?.[k]||[0,0,0],b1=d.wh?.[k]||[0,0,0];WH[k]=[0,1,2].map(i=>(a1[i]||0)*a+(+b1[i]||0));if(WH[k].some(v=>Math.abs(v)>1e-4))wz=true}P.wh=wz?WH:null;
 P.duo=d.duo?.on?{a:d.duo.a,b:d.duo.b,amt:(d.duo.amt??100)/100}:null;
 if(Object.keys(ADJ0).every(k=>Math.abs(P[k])<.01)&&!P.split&&P.lift.every(v=>!v)&&P.gain.every(v=>v===1)&&!P.lc&&!P.uc&&!P.hsl&&!P.bw&&!P.mix&&!P.duo&&!P.wh)return null;
 P.key=JSON.stringify(P);return P}
function hslTable(b){const C=HB.map(o=>o[2]),t=new Float32Array(1080);for(let h=0;h<360;h++){let i=7;for(let j=0;j<8;j++)if(h>=C[j])i=j;const j=(i+1)%8,h1=j?C[j]:360,f=(h-C[i])/(h1-C[i]);for(let k=0;k<3;k++){const v=b[i][k]*(1-f)+b[j][k]*f;t[h*3+k]=k===0?v*.3:k===1?v/100:v/100*.3}}return t}
function develop(src,P){const w=src.width,h=src.height,c=mk(w,h),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(src,0,0);const id=x.getImageData(0,0,w,h),a=id.data;
 const ex=2**(P.exp/100*1.6),cn=Math.max(.05,1+P.con/100*.9),hl=P.hl/100,sh=P.sh/100,fd=P.fade/100,t=P.temp/100,ti=P.tint/100;
 const rl=Math.max(0,P.roll/100),dn=Math.max(0,P.dens/100),WV=P.wh&&['s','m','h'].map(k=>{const[x,y,l]=P.wh[k],r=Math.min(1,Math.hypot(x,y)),c=hexRgb(hslHex(Math.atan2(y,x)*180/Math.PI,1,.5)).map(v=>v/255),mn=(c[0]+c[1]+c[2])/3;return c.map(v=>(v-mn)*r*1.5).concat(l/100)}),mul=[1+t*.2+ti*.05,1-ti*.14,1-t*.22+ti*.05],lf=P.lift,gn=P.gain,lk=(A,v)=>A[v<0?0:v>255?255:Math.round(v)];
 const LM=P.lc?.m&&curveLUT(P.lc.m),LC=['r','g','b'].map(k=>P.lc?.[k]&&curveLUT(P.lc[k])),la=P.lca,UM=P.uc&&!isId(P.uc.m)&&curveLUT(P.uc.m),UC=['r','g','b'].map(k=>P.uc&&!isId(P.uc[k])&&curveLUT(P.uc[k]));
 const LUT=[new Float32Array(256),new Float32Array(256),new Float32Array(256)];
 for(let i=0;i<256;i++){let v=i/255*ex;const q=Math.min(v,1);v+=sh*1.1*q*(1-q)*(1-q)+hl*.9*q*q*(1-q);if(hl<0&&v>1)v=1+(v-1)*(1+hl);v=(v-.5)*cn+.5;v=fd*.16+v*(1-fd*.24);
  for(let k=0;k<3;k++){let u=Math.max(0,v*mul[k]);u=lf[k]+u*(gn[k]-lf[k]);if(WV){u*=1+WV[2][k]*.3+WV[2][3]*.3;u+=(WV[0][k]*.12+WV[0][3]*.12)*(1-Math.min(u,1));u=Math.pow(Math.max(0,u),1/Math.max(.2,1+WV[1][k]*.35+WV[1][3]*.4))}if(rl){const kn=1-rl*.45;if(u>kn)u=kn+(1-kn)*(1-Math.exp(-(u-kn)/(1-kn)))}u=Math.min(1,Math.max(0,u));let y=u*255;if(LM)y+=(lk(LM,y)-y)*la;if(LC[k])y+=(lk(LC[k],y)-y)*la;if(UM)y=lk(UM,y);if(UC[k])y=lk(UC[k],y);LUT[k][i]=y}}
 const R=LUT[0],G=LUT[1],B=LUT[2],sat=Math.max(0,1+P.sat/100),vb=P.vib/100,sp=P.split,mx=P.mix,bw=P.bw,bwa=P.bwa,hs=P.hsl&&hslTable(P.hsl);
 const sr=sp?(sp.s[0]-128)*sp.sa:0,sg=sp?(sp.s[1]-128)*sp.sa:0,sb=sp?(sp.s[2]-128)*sp.sa:0,hr=sp?(sp.h[0]-128)*sp.ha:0,hg=sp?(sp.h[1]-128)*sp.ha:0,hb=sp?(sp.h[2]-128)*sp.ha:0;
 let du=null,da=0;if(P.duo){const A=hexRgb(P.duo.a),Bc=hexRgb(P.duo.b);du=new Float32Array(768);da=P.duo.amt;for(let l=0;l<256;l++){const q=l/255,s=q*q*(3-2*q)*.35+q*.65;for(let k=0;k<3;k++)du[l*3+k]=A[k]+(Bc[k]-A[k])*s}}
 for(let i=0;i<a.length;i+=4){let r=R[a[i]],g=G[a[i+1]],b=B[a[i+2]];
  if(mx){const r2=mx[0][0]*r+mx[0][1]*g+mx[0][2]*b,g2=mx[1][0]*r+mx[1][1]*g+mx[1][2]*b,b2=mx[2][0]*r+mx[2][1]*g+mx[2][2]*b;r=r2;g=g2;b=b2}
  if(bw){const m=bw[0]*r+bw[1]*g+bw[2]*b;r+=(m-r)*bwa;g+=(m-g)*bwa;b+=(m-b)*bwa}
  let k=sat;if(vb){const M=r>g?(r>b?r:b):(g>b?g:b),N=r<g?(r<b?r:b):(g<b?g:b);k*=1+vb*(1-(M-N)/255)}
  if(k!==1){const l=.299*r+.587*g+.114*b;r=l+(r-l)*k;g=l+(g-l)*k;b=l+(b-l)*k}
  if(dn){const M=r>g?(r>b?r:b):(g>b?g:b),N=r<g?(r<b?r:b):(g<b?g:b),f=1-dn*Math.max(0,M-N)/255*.35;r*=f;g*=f;b*=f}
  if(hs){let R1=r/255,G1=g/255,B1=b/255;R1=R1<0?0:R1>1?1:R1;G1=G1<0?0:G1>1?1:G1;B1=B1<0?0:B1>1?1:B1;const M=Math.max(R1,G1,B1),N=Math.min(R1,G1,B1),dd=M-N;
   if(dd>.004){let L=(M+N)/2,Sx=L>.5?dd/(2-M-N):dd/(M+N),H=(M===R1?(G1-B1)/dd+(G1<B1?6:0):M===G1?(B1-R1)/dd+2:(R1-G1)/dd+4)*60;const o=((H|0)%360)*3,dh=hs[o],ds=hs[o+1],dl=hs[o+2];
    if(dh||ds||dl){H=(H+dh+360)%360;Sx=Math.max(0,Math.min(1,Sx*(1+ds)));L=Math.max(0,Math.min(1,L+dl*Sx));const q=L<.5?L*(1+Sx):L+Sx-L*Sx,p=2*L-q,hk=H/360;r=hue2(p,q,hk+1/3)*255;g=hue2(p,q,hk)*255;b=hue2(p,q,hk-1/3)*255}}}
  if(sp){const q=Math.max(0,Math.min(1,(.299*r+.587*g+.114*b)/255)),ws=(1-q)*(1-q),wh=q*q;r+=sr*ws+hr*wh;g+=sg*ws+hg*wh;b+=sb*ws+hb*wh}
  if(du){const o=Math.max(0,Math.min(255,.299*r+.587*g+.114*b))*3|0;const oo=o-o%3;r+=(du[oo]-r)*da;g+=(du[oo+1]-g)*da;b+=(du[oo+2]-b)*da}
  a[i]=r;a[i+1]=g;a[i+2]=b}
 x.putImageData(id,0,0);return c}

