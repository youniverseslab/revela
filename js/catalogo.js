/* Revela · catálogo: proporciones, tipografías, ajustes por defecto, texturas, marcos y estilos (LOOKS) */
/* ---------- catálogo ---------- */
const ICON={
 formato:'<path d="M6 2v14a2 2 0 0 0 2 2h14"/><path d="M2 6h14a2 2 0 0 1 2 2v14"/>',
 ajustes:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.3" fill="var(--pn)"/><circle cx="15" cy="17" r="2.3" fill="var(--pn)"/>',
 estilos:'<circle cx="9" cy="10" r="5"/><circle cx="15" cy="10" r="5"/><circle cx="12" cy="15" r="5"/>',
 efectos:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/>',
 marcos:'<rect x="3" y="3" width="18" height="18" rx="1"/><rect x="7" y="7" width="10" height="8"/>',
 texto:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
 portadas:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M7 16h10M7 18.5h6M4 11l5-4 4 3 3-2 4 3"/>',
 capas:'<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
 exportar:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const svg=n=>`<svg class="i" viewBox="0 0 24 24">${ICON[n]}</svg>`;
const TABS=[['formato','Formato'],['ajustes','Ajustes'],['estilos','Estilos'],['efectos','Efectos'],['marcos','Marcos'],['texto','Texto'],['portadas','Portadas'],['capas','Capas'],['exportar','Exportar']];
const RAT={'1:1':1,'4:5':.8,'9:16':9/16,'16:9':16/9,'3:2':1.5,'2:3':2/3,'4:3':4/3,'3:4':.75,'A4':1/Math.SQRT2,'21:9':21/9};
const RATL=[['orig','Original'],['1:1','1:1'],['4:5','4:5'],['9:16','9:16'],['16:9','16:9'],['3:2','3:2'],['2:3','2:3'],['4:3','4:3'],['3:4','3:4'],['A4','A4'],['21:9','Cine 21:9'],['custom','Libre']];
const FONTS=[['Inter',800],['Bebas Neue',400],['Anton',400],['Oswald',700],['Archivo Black',400],['Unbounded',800],['Syne',800],['Rubik Mono One',400],['Playfair Display',900],['Fraunces',900],['Abril Fatface',400],['DM Serif Display',400],['Instrument Serif',400],['Cormorant Garamond',600],['Shrikhand',400],['Permanent Marker',400],['Caveat',600],['Space Mono',700],['Special Elite',400],['VT323',400],['Figtree',700]];
const fontW=f=>(FONTS.find(o=>o[0]===f)||[0,400])[1];
const BLENDS=[['source-over','Normal'],['multiply','Multiplicar'],['screen','Trama'],['overlay','Superponer'],['soft-light','Luz suave'],['hard-light','Luz fuerte'],['darken','Oscurecer'],['lighten','Aclarar'],['color-dodge','Sobreexponer color'],['difference','Diferencia'],['color','Color'],['luminosity','Luminosidad']];
const ADJ0={exp:0,con:0,hl:0,sh:0,fade:0,roll:0,temp:0,tint:0,vib:0,sat:0,dens:0};
const CURVE0=()=>({m:[[0,0],[255,255]],r:[[0,0],[255,255]],g:[[0,0],[255,255]],b:[[0,0],[255,255]]});
const HSL0=()=>Array.from({length:8},()=>[0,0,0]);
const DUO0={on:false,a:'#1b1033',b:'#ffb36b',amt:100};
const WH0=()=>({s:[0,0,0],m:[0,0,0],h:[0,0,0]});
const wv=(hue,amt,l=0)=>[+(Math.cos(hue*Math.PI/180)*amt).toFixed(3),+(Math.sin(hue*Math.PI/180)*amt).toFixed(3),l];
const DUOS=[['#1b1033','#ffb36b'],['#0b2545','#8ee3ef'],['#2d0b1e','#ff7ab6'],['#151515','#f4e04d'],['#0f3d2e','#e6f2c8'],['#3a0ca3','#f72585'],['#2b1a10','#f3d9b1'],['#10243e','#ff6b3d']];
const HB=[['Rojos','#e5484d',0],['Naranjas','#f2862f',30],['Amarillos','#f2c94c',60],['Verdes','#46a758',120],['Aguamarinas','#2bb3b1',180],['Azules','#3e7bfa',225],['Púrpuras','#8e4ec6',270],['Magentas','#d6409f',315]];
const FX0={grain:0,grainSize:1,vig:0,leak:0,bloom:0,hal:0,lens:0,chroma:0,scan:0,date:false,dateText:defDate(),tex:'none',texAmt:60,bars:0};
const FRN={none:'Sin marco',thin:'Borde fino',black:'Borde negro',round:'Esquinas redondas',polaroid:'Polaroid',instax:'Instantánea',cinta:'Cinta adhesiva',flotante:'Copia flotante',gallery:'Paspartú',cuadro:'Cuadro de galería',film35:'Carrete 35 mm',neg120:'Negativo 6×6',super8:'Super 8',diapositiva:'Diapositiva',emulsion:'Emulsión instantánea',sello:'Sello postal',deckle:'Borde dentado',rasgado:'Papel rasgado'};
const FRDEF={none:'#ffffff',thin:'#ffffff',black:'#0d0d0d',round:'#ffffff',polaroid:'#f6f4ee',instax:'#fbfbf8',cinta:'#fbfaf6',flotante:'#ffffff',gallery:'#f2efe8',cuadro:'#2b2118',film35:'#121110',neg120:'#15110d',super8:'#0b0b0b',diapositiva:'#f2f0ea',emulsion:'#0d0d0c',sello:'#fbf8f0',deckle:'#f1ead8',rasgado:'#fbfaf6'};
const CAPF=new Set(['polaroid','instax','gallery','cinta','deckle','diapositiva','sello']);
const TEX={papel:['Papel viejo','multiply'],acuarela:['Acuarela','multiply'],kraft:['Kraft','multiply'],lienzo:['Lienzo','overlay'],cuadricula:['Cuadrícula','multiply'],hormigon:['Hormigón','overlay'],polvo:['Polvo','source-over'],rayas:['Película rayada','source-over'],quemado:['Película quemada','screen'],prisma:['Prisma','screen'],bokeh:['Bokeh','screen'],gotas:['Gotas','source-over'],persianas:['Luz de persiana','multiply'],manchas:['Manchas químicas','multiply'],pliegue:['Pliegues','overlay'],arrugado:['Arrugado','overlay'],fotocopia:['Fotocopia','multiply'],semitono:['Semitono','multiply'],grunge:['Grunge','multiply']};

/* filtros: curvas por canal, mezclador HSL (8 tonos: rojo…magenta), virados, mezcla de canales */
const FP={
 c400:{con:-5,sat:-6,temp:6,curve:{m:[[0,16],[60,66],[128,134],[196,204],[255,246]],r:[[0,0],[128,133],[255,255]],b:[[0,8],[128,124],[255,242]]},hsl:[[0,-5,0],[0,-8,8],[-10,-10,0],[25,-25,0],[0,-10,0],[-5,-15,0],[0,-10,0],[0,-10,0]],split:{s:[100,140,140],sa:.15,h:[255,215,180],ha:.18}},
 f400:{exp:5,con:-12,sat:-12,tint:-4,curve:{m:[[0,22],[70,82],[190,202],[255,246]],g:[[0,4],[128,132],[255,255]],b:[[0,14],[128,130],[255,248]]},hsl:[[0,-15,0],[0,-10,10],[10,-15,5],[30,-10,10],[10,5,0],[-10,-10,5],[0,-10,0],[0,-20,0]]},
 e100:{con:12,sat:18,vib:10,curve:{m:[[0,0],[60,48],[128,128],[196,210],[255,255]],r:[[0,0],[128,134],[255,255]],b:[[0,4],[128,126],[255,255]]},hsl:[[0,15,0],[0,5,5],[0,10,0],[-5,10,-5],[0,10,0],[0,20,-10],[0,10,0],[0,10,0]]},
 k64:{con:18,sat:10,curve:{m:[[0,0],[50,36],[128,128],[210,224],[255,255]],r:[[0,0],[128,140],[255,255]],b:[[0,10],[128,118],[255,244]]},hsl:[[0,20,-10],[-5,10,0],[-12,15,-5],[-20,-5,-10],[0,0,-5],[-10,15,-20],[0,0,0],[0,0,0]]},
 v50:{con:22,sat:30,vib:15,curve:{m:[[0,0],[64,50],[128,128],[192,206],[255,255]]},hsl:[[0,10,0],[0,5,0],[0,10,0],[0,25,-10],[0,15,-5],[0,25,-15],[0,15,0],[0,10,0]]},
 a200:{con:5,sat:6,tint:-8,curve:{m:[[0,12],[128,130],[255,250]],g:[[0,0],[128,134],[255,255]]},hsl:[[0,12,0],[0,0,0],[0,0,0],[10,5,0],[0,0,0],[0,5,0],[0,0,0],[0,0,0]]},
 g200:{temp:20,sat:8,con:8,curve:{m:[[0,10],[128,132],[255,250]],r:[[0,0],[128,136],[255,255]],b:[[0,0],[128,120],[255,240]]},hsl:[[0,0,0],[0,10,5],[-8,15,0],[-15,-10,0],[0,-10,0],[0,-10,0],[0,0,0],[0,0,0]]},
 u400:{con:15,sat:20,temp:10,curve:{m:[[0,4],[64,56],[192,206],[255,252]]},hsl:[[0,15,0],[0,15,0],[0,15,0],[0,5,0],[0,0,0],[0,10,0],[0,0,0],[0,0,0]]},
 t800:{temp:-28,tint:6,con:8,curve:{m:[[0,14],[128,128],[255,250]],r:[[0,0],[160,170],[255,255]],b:[[0,20],[128,138],[255,245]]},split:{s:[60,110,160],sa:.25,h:[255,190,150],ha:.2}},
 x2:{sat:20,con:10,curve:{r:[[0,0],[64,40],[128,140],[200,230],[255,255]],g:[[0,0],[64,52],[128,138],[200,222],[255,255]],b:[[0,50],[128,120],[255,200]]}},
 x400:{bw:[.33,.5,.17],con:15,curve:{m:[[0,0],[50,30],[128,130],[200,222],[255,255]]}},
 h5:{bw:[.3,.59,.11],curve:{m:[[0,16],[64,64],[128,128],[200,206],[255,244]]}},
 rojo:{bw:[.85,.2,-.05],con:20,curve:{m:[[0,0],[60,44],[128,128],[200,214],[255,255]]}},
 ir:{bw:[.2,1.15,-.35],con:10,exp:5,curve:{m:[[0,0],[100,110],[255,255]]}},
 selenio:{bw:[.3,.59,.11],con:12,split:{s:[110,90,130],sa:.4,h:[200,200,215],ha:.15},curve:{m:[[0,6],[128,126],[255,250]]}},
 sepia:{bw:[.3,.59,.11],fade:10,split:{s:[120,80,40],sa:.6,h:[255,220,170],ha:.5}},
 bnmate:{bw:[.3,.59,.11],con:-5,curve:{m:[[0,40],[128,130],[255,232]]}},
 alto:{bw:[.35,.55,.1],curve:{m:[[0,0],[80,30],[128,128],[176,226],[255,255]]}},
 teal:{con:10,sat:5,curve:{m:[[0,6],[128,128],[255,250]],b:[[0,24],[128,128],[255,232]],r:[[0,0],[128,130],[255,255]]},hsl:[[10,5,0],[0,20,8],[-15,-10,0],[60,-35,-10],[-10,15,-5],[-15,10,-10],[-30,-20,0],[-20,-20,0]],split:{s:[20,120,140],sa:.35,h:[255,180,110],ha:.25}},
 bleach:{sat:-55,con:35,exp:-5,curve:{m:[[0,0],[60,40],[128,130],[200,220],[255,255]]}},
 nochecine:{exp:-12,temp:-22,con:12,sat:-15,curve:{m:[[0,10],[64,48],[128,120],[255,236]],b:[[0,30],[128,140],[255,240]]},split:{s:[30,60,120],sa:.35,h:[128,128,128],ha:0}},
 verde:{tint:-25,con:15,sat:-20,curve:{g:[[0,10],[128,140],[255,250]],m:[[0,0],[60,44],[200,214],[255,255]]}},
 western:{temp:30,sat:-20,con:15,curve:{m:[[0,10],[128,132],[255,240]],b:[[0,0],[128,110],[255,220]]},hsl:[[0,-10,0],[0,10,5],[-10,10,0],[-30,-40,0],[0,-40,0],[0,-40,0],[0,-30,0],[0,-30,0]]},
 neon:{con:20,sat:25,split:{s:[60,0,170],sa:.4,h:[255,90,200],ha:.25},curve:{m:[[0,0],[64,40],[255,255]]}},
 anamorfico:{con:-5,sat:-5,temp:-8,curve:{m:[[0,18],[128,124],[255,245]],b:[[0,20],[128,132],[255,245]]},hsl:[[0,0,0],[0,10,10],[0,0,0],[30,-20,0],[0,10,0],[-5,10,-5],[0,0,0],[0,0,0]],split:{h:[255,200,160],ha:.2,s:[40,90,140],sa:.25}},
 aero:{mix:[[.1,.9,0],[.9,.15,0],[0,0,1]],sat:15,con:10},
 rosa:{exp:8,con:-15,fade:20,sat:-15,split:{h:[255,190,210],ha:.35,s:[160,110,140],sa:.2},curve:{m:[[0,24],[255,248]]}},
 desierto:{temp:30,sat:-25,con:5,fade:15,hsl:[[0,0,0],[0,10,5],[-10,0,0],[-40,-40,0],[0,-40,0],[0,-50,0],[0,-30,0],[0,-30,0]]},
 bosque:{exp:-8,con:15,sat:-10,temp:-5,hsl:[[0,-10,0],[0,-10,0],[-20,-20,-10],[15,-20,-20],[0,-10,-10],[0,-30,-10],[0,-20,0],[0,-20,0]],curve:{m:[[0,10],[64,50],[128,120],[255,240]]}},
 nordico:{exp:10,temp:-15,sat:-30,con:-10,curve:{m:[[0,20],[128,138],[255,252]]}},
 mate:{fade:50,con:-15,sat:-15},
 pastel:{exp:10,con:-25,fade:30,sat:-20,split:{h:[255,200,220],ha:.3,s:[128,128,128],sa:0}},
 lofi:{con:30,sat:20,vib:10,curve:{m:[[0,10],[64,40],[192,220],[255,248]]},split:{s:[40,60,100],sa:.2,h:[128,128,128],ha:0}},
 setenta:{temp:22,tint:-6,sat:-10,fade:25,curve:{b:[[0,30],[128,110],[255,210]],g:[[0,10],[128,136],[255,245]]}},
 melancolia:{sat:-45,con:10,temp:-10,fade:15},
 frio:{temp:-30,tint:5,sat:-5},
 calido:{exp:8,vib:40,temp:15,con:5},
 blockbuster:{con:20,roll:40,dens:30,sat:5,wheels:{s:wv(195,.55,-5),m:wv(30,.12),h:wv(35,.35,5)},hsl:[[8,10,0],[0,15,5],[-15,-15,0],[50,-40,-10],[-10,20,-5],[-15,15,-10],[-30,-30,0],[-20,-30,0]],curve:{m:[[0,6],[40,30],[128,128],[220,236],[255,250]]}},
 acero:{con:15,sat:-30,dens:20,roll:30,wheels:{s:wv(170,.35,-8),m:wv(90,.25),h:wv(60,.2)},curve:{m:[[0,10],[60,44],[128,124],[200,210],[255,244]]},hsl:[[0,-20,0],[0,-10,0],[0,-10,0],[-10,-30,-10],[0,-30,0],[0,-40,0],[0,-40,0],[0,-40,0]]},
 nordicodrama:{sat:-35,con:-5,roll:30,wheels:{s:wv(210,.3,10),m:wv(200,.12),h:wv(200,.08,-5)},curve:{m:[[0,26],[128,126],[255,238]]}},
 horadorada:{roll:35,dens:15,temp:10,vib:15,wheels:{s:wv(300,.15),m:wv(40,.2),h:wv(45,.45,5)},curve:{m:[[0,4],[128,132],[255,252]]}},
 nocheazul:{exp:-35,sat:-40,con:10,roll:40,wheels:{s:wv(220,.6,-10),m:wv(215,.45,-10),h:wv(205,.3,-10)},curve:{m:[[0,0],[128,110],[255,200]]}},
 neonnoir:{con:30,dens:30,sat:15,roll:30,wheels:{s:wv(260,.5,-10),m:wv(300,.15),h:wv(185,.35)},hsl:[[-10,20,0],[-20,0,0],[0,-30,0],[60,-20,0],[0,30,0],[20,30,0],[0,30,0],[0,20,0]]},
 belico:{sat:-60,con:35,dens:20,roll:20,wheels:{s:wv(190,.25,-5),m:wv(60,.1),h:wv(45,.15)},curve:{m:[[0,0],[60,36],[128,130],[200,222],[255,250]]}},
 copia:{con:18,roll:55,dens:35,sat:8,wheels:{s:wv(190,.3,-4),m:wv(30,.06),h:wv(45,.2)},curve:{m:[[0,8],[50,34],[128,126],[200,214],[255,246]],r:[[0,0],[128,130],[255,252]],b:[[0,12],[128,126],[255,238]]}},
 negcine:{con:-12,sat:-20,roll:45,dens:10,wheels:{s:wv(170,.2,4),m:wv(80,.08),h:wv(40,.1)},curve:{m:[[0,14],[128,128],[255,244]]}},
 setentacine:{temp:20,fade:25,sat:-15,roll:35,dens:20,wheels:{s:wv(30,.25,6),m:wv(55,.25),h:wv(50,.3)}},
 cifi:{temp:-25,sat:-20,con:15,roll:50,wheels:{s:wv(190,.45,-5),m:wv(185,.25),h:wv(180,.15,5)},hsl:[[0,-30,0],[0,-20,0],[0,-30,0],[30,-20,0],[0,20,0],[0,10,0],[0,-20,0],[0,-20,0]]},
 indie:{con:-8,sat:-15,roll:40,dens:15,fade:10,wheels:{s:wv(150,.2,4),m:wv(40,.1),h:wv(35,.2)},hsl:[[0,-10,0],[0,5,5],[-10,-20,0],[20,-35,-5],[0,-20,0],[-5,-20,0],[0,-20,0],[0,-20,0]]},
 monocine:{bw:[.3,.6,.1],con:25,roll:40,wheels:{s:wv(215,.18,-5),m:[0,0,0],h:wv(40,.08)},curve:{m:[[0,4],[60,40],[128,128],[210,226],[255,250]]}},
 moody:{exp:-8,con:10,sat:-20,dens:25,roll:30,fade:15,wheels:{s:wv(200,.25),m:wv(30,.08),h:wv(35,.15,-5)},hsl:[[0,-10,0],[0,5,5],[-15,-30,-10],[20,-50,-20],[0,-40,-15],[-10,-40,-15],[0,-30,0],[0,-30,0]],curve:{m:[[0,28],[64,56],[128,122],[200,200],[255,238]]}},
 airy:{exp:15,con:-25,hl:-20,sh:25,sat:-10,vib:10,roll:35,wheels:{s:wv(200,.1,6),m:[0,0,0],h:wv(40,.08,5)},hsl:[[0,-5,5],[0,-5,10],[-10,-30,10],[30,-40,10],[0,-20,10],[-10,-20,10],[0,-20,0],[0,-20,0]],curve:{m:[[0,22],[128,140],[255,252]]}},
 tealmatte:{con:5,fade:25,sat:-10,roll:25,wheels:{s:wv(190,.4,4),m:[0,0,0],h:wv(35,.25)},hsl:[[10,0,0],[0,10,5],[-20,-20,0],[60,-30,-10],[-10,10,-5],[-20,0,-10],[0,-30,0],[0,-30,0]]},
 otonocalido:{temp:15,sat:-5,dens:20,roll:30,wheels:{s:wv(20,.2,-4),m:wv(35,.15),h:wv(45,.2)},hsl:[[0,10,-5],[-5,20,0],[-15,15,-5],[-40,-20,-10],[0,-30,0],[0,-30,-5],[0,-20,0],[0,-20,0]]},
 boda:{exp:10,con:-15,sat:-8,roll:45,fade:12,wheels:{s:wv(30,.1,5),m:[0,0,0],h:wv(30,.1,4)},hsl:[[0,-5,5],[0,-10,8],[0,-20,5],[20,-30,10],[0,-10,5],[0,-15,5],[0,-10,0],[0,-10,0]]},
 urbano:{con:25,sat:-35,dens:25,roll:30,wheels:{s:wv(195,.3,-5),m:[0,0,0],h:wv(45,.12)},curve:{m:[[0,10],[64,48],[128,128],[200,214],[255,248]]}},
 retratopro:{con:5,sat:-5,roll:40,wheels:{s:wv(200,.1),m:wv(30,.05),h:wv(40,.08)},hsl:[[0,-5,5],[-5,-10,10],[0,-10,0],[0,-20,0],[0,-10,0],[0,-10,0],[0,0,0],[0,-10,0]]},
 paisajepro:{con:15,vib:25,roll:45,dens:20,hl:-25,sh:15,hsl:[[0,10,0],[0,10,0],[-5,15,0],[5,20,-10],[0,20,-5],[-5,25,-15],[0,10,0],[0,10,0]]},
 cremoso:{fade:20,con:-10,temp:8,sat:-15,roll:30,wheels:{s:wv(50,.18,8),m:[0,0,0],h:wv(45,.15)}},
 fresco:{exp:8,temp:-10,con:8,vib:15,roll:30,wheels:{s:wv(210,.15),m:[0,0,0],h:wv(200,.06)}},
 desatpro:{sat:-40,con:15,roll:35,dens:20,wheels:{s:wv(210,.2,-3),m:[0,0,0],h:wv(40,.1)}},
 polaroid:{con:-10,fade:35,temp:12,sat:-10,hl:-20,lift:[.06,.05,.03],split:{s:[90,140,150],sa:.25,h:[255,220,170],ha:.25}},
 instax:{exp:8,con:-6,fade:20,temp:-4,sat:5,lift:[.03,.04,.05]},
 vintage:{con:-15,fade:45,temp:25,sat:-35,lift:[.1,.07,.03],gain:[1,.96,.85],split:{s:[70,60,40],sa:.2,h:[255,215,160],ha:.3}}};
const LOOKS={none:{n:'Original',c:'color',p:{}},
 polaroid:{n:'Polaroid',c:'rap',p:FP.polaroid,fx:{grain:20,vig:25},frame:'polaroid'},
 instax:{n:'Instantánea',c:'rap',p:FP.instax,fx:{grain:12,vig:10},frame:'instax'},
 album:{n:'Álbum de fotos',c:'rap',p:FP.instax,fx:{grain:12},frame:'cinta'},
 desechable:{n:'Desechable',c:'rap',p:{exp:10,con:25,sat:15,temp:5,curve:{m:[[0,8],[64,58],[128,135],[200,215],[255,250]]}},fx:{vig:45,grain:25,date:true,bloom:20}},
 vintage:{n:'Vintage',c:'rap',p:FP.vintage,fx:{grain:35,vig:45,tex:'polvo',texAmt:50},frame:'deckle'},
 super8:{n:'Super 8',c:'rap',p:{con:15,fade:20,temp:30,sat:15,lift:[.06,.03,0],gain:[1,.95,.82]},fx:{grain:70,grainSize:2,vig:60,leak:45,chroma:15,hal:25,date:true},frame:'super8'},
 vhs:{n:'VHS',c:'rap',p:{con:-10,sat:20,temp:-5,tint:8,fade:15,lift:[.04,.02,.06]},fx:{grain:30,chroma:60,scan:50,date:true,bloom:15}},
 tungsteno:{n:'Cine nocturno',c:'rap',p:FP.t800,fx:{hal:55,grain:30,vig:20}},
 film35:{n:'Carrete 35 mm',c:'rap',p:{con:5,fade:15,temp:10,sat:-5,lift:[.03,.03,.02],split:{s:[40,90,100],sa:.25,h:[255,200,140],ha:.2}},fx:{grain:40,vig:20},frame:'film35'},
 neg120:{n:'Medio formato',c:'rap',p:FP.c400,fx:{grain:25,vig:15},frame:'neg120'},
 diapositiva:{n:'Diapositiva',c:'rap',p:FP.e100,fx:{vig:20,grain:15},frame:'diapositiva'},
 peel:{n:'Instantánea vintage',c:'rap',p:{...FP.f400,fade:15},fx:{grain:20,vig:25},frame:'emulsion'},
 galeria:{n:'Galería',c:'rap',p:FP.k64,fx:{grain:10},frame:'cuadro'},
 postal:{n:'Postal',c:'rap',p:{temp:18,fade:25,sat:-20,con:-5,curve:{m:[[0,18],[128,132],[255,240]]}},fx:{tex:'papel',texAmt:40,grain:20},frame:'sello'},
 recorte:{n:'Recorte',c:'rap',p:{sat:-15,con:15},fx:{tex:'fotocopia',texAmt:45,grain:15},frame:'rasgado'},
 cinemascope:{n:'Cinemascope',c:'rap',p:FP.copia,fx:{bars:2.39,hal:20,grain:22,vig:20}},
 trailer:{n:'Tráiler',c:'rap',p:FP.blockbuster,fx:{bars:2.39,bloom:15,grain:12,vig:25}},
 lomo:{n:'Lomo',c:'rap',p:{con:45,sat:35,vib:20,exp:5,split:{s:[0,80,140],sa:.3,h:[255,230,120],ha:.25}},fx:{vig:80,grain:15}},
 noir:{n:'Noir',c:'rap',p:{bw:[.33,.5,.17],con:45,sh:-25,exp:-5,hl:10},fx:{grain:45,vig:55}},
 antiguo:{n:'Antiguo',c:'rap',p:{bw:[.3,.59,.11],con:-5,fade:30,split:{s:[90,60,30],sa:.55,h:[255,225,175],ha:.45}},fx:{tex:'arrugado',texAmt:55,vig:55,grain:30},frame:'gallery'},
 fanzine:{n:'Fanzine',c:'rap',p:{bw:[.3,.59,.11],con:60,exp:5},fx:{tex:'semitono',texAmt:90,grain:10}},
 c400:{n:'Retrato 400',c:'color',p:FP.c400},f400:{n:'Pastel 400H',c:'color',p:FP.f400},e100:{n:'Vivo 100',c:'color',p:FP.e100},k64:{n:'Clásico 64',c:'color',p:FP.k64},v50:{n:'Paisaje 50',c:'color',p:FP.v50},a200:{n:'Cotidiano 200',c:'color',p:FP.a200},g200:{n:'Dorado 200',c:'color',p:FP.g200},u400:{n:'Ultra 400',c:'color',p:FP.u400},t800:{n:'Tungsteno 800',c:'color',p:FP.t800},x2:{n:'Proceso cruzado',c:'color',p:FP.x2},
 x400:{n:'Grano 400',c:'bn',p:FP.x400},h5:{n:'Plata 400',c:'bn',p:FP.h5},rojo:{n:'Filtro rojo',c:'bn',p:FP.rojo},ir:{n:'Infrarrojo',c:'bn',p:FP.ir},selenio:{n:'Selenio',c:'bn',p:FP.selenio},sepia:{n:'Sepia',c:'bn',p:FP.sepia},bnmate:{n:'B/N mate',c:'bn',p:FP.bnmate},alto:{n:'Alto contraste',c:'bn',p:FP.alto},
 teal:{n:'Teal y naranja',c:'cine',p:FP.teal},bleach:{n:'Blanqueo omitido',c:'cine',p:FP.bleach},nochecine:{n:'Noche americana',c:'cine',p:FP.nochecine},verde:{n:'Verde digital',c:'cine',p:FP.verde},western:{n:'Western',c:'cine',p:FP.western},neon:{n:'Neón',c:'cine',p:FP.neon},anamorfico:{n:'Anamórfico',c:'cine',p:FP.anamorfico},
 blockbuster:{n:'Blockbuster',c:'cine',p:FP.blockbuster},copia:{n:'Copia de proyección',c:'cine',p:FP.copia},negcine:{n:'Negativo de cine',c:'cine',p:FP.negcine},acero:{n:'Thriller acero',c:'cine',p:FP.acero},nordicodrama:{n:'Drama nórdico',c:'cine',p:FP.nordicodrama},horadorada:{n:'Hora dorada',c:'cine',p:FP.horadorada},nocheazul:{n:'Noche azul',c:'cine',p:FP.nocheazul},neonnoir:{n:'Neo-noir',c:'cine',p:FP.neonnoir},belico:{n:'Bélico',c:'cine',p:FP.belico},setentacine:{n:'Cine 70',c:'cine',p:FP.setentacine},cifi:{n:'Ciencia ficción',c:'cine',p:FP.cifi},indie:{n:'Indie',c:'cine',p:FP.indie},monocine:{n:'Monocromo cine',c:'cine',p:FP.monocine},
 moody:{n:'Oscuro y sereno',c:'foto',p:FP.moody},airy:{n:'Luminoso',c:'foto',p:FP.airy},tealmatte:{n:'Teal mate',c:'foto',p:FP.tealmatte},otonocalido:{n:'Otoño cálido',c:'foto',p:FP.otonocalido},boda:{n:'Boda suave',c:'foto',p:FP.boda},urbano:{n:'Urbano',c:'foto',p:FP.urbano},retratopro:{n:'Retrato limpio',c:'foto',p:FP.retratopro},paisajepro:{n:'Paisaje',c:'foto',p:FP.paisajepro},cremoso:{n:'Crema',c:'foto',p:FP.cremoso},fresco:{n:'Fresco',c:'foto',p:FP.fresco},desatpro:{n:'Desaturado',c:'foto',p:FP.desatpro},
 aero:{n:'Infrarrojo color',c:'crea',p:FP.aero},rosa:{n:'Polvo rosa',c:'crea',p:FP.rosa},desierto:{n:'Desierto',c:'crea',p:FP.desierto},bosque:{n:'Bosque',c:'crea',p:FP.bosque},nordico:{n:'Nórdico',c:'crea',p:FP.nordico},mate:{n:'Mate',c:'crea',p:FP.mate},pastel:{n:'Pastel',c:'crea',p:FP.pastel},lofi:{n:'Lo-fi',c:'crea',p:FP.lofi},setenta:{n:'Años 70',c:'crea',p:FP.setenta},melancolia:{n:'Melancolía',c:'crea',p:FP.melancolia},frio:{n:'Frío',c:'crea',p:FP.frio},calido:{n:'Verano',c:'crea',p:FP.calido}};
const LCATS=[['rap','Rápidos'],['cine','Cine'],['foto','Foto'],['color','Película'],['bn','B/N'],['crea','Arte']];

