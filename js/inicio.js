/* Revela · arranque (se carga el último para que todo esté definido) */
new ResizeObserver(req).observe($('#stage'));
/* ---------- inicio ---------- */
{const sid=addSrc(sample(),'Atardecer (ejemplo)'),d=newDoc(sid);d.ratio='1:1';applyLook(d,'polaroid');d.frame.caption='atardecer en la costa';d.isSample=true;DOCS.push(d)}
placeLB();MQ.addEventListener('change',()=>{placeLB();req()});showTab('estilos');after();
const FONTP=Promise.all(FONTS.map(([f,w])=>document.fonts.load(`${w} 40px "${f}"`)).concat(['italic 700 40px "Playfair Display"','italic 900 40px "Playfair Display"','italic 400 40px "Instrument Serif"','italic 600 40px "Cormorant Garamond"','600 40px Caveat','400 40px "Space Mono"','400 40px Inter','400 40px "Special Elite"'].map(s=>document.fonts.load(s)))).catch(()=>{}).then(()=>{FONTOK=true;renderThumbs();req()});
// kit del Lab: al cambiar el modo claro/oscuro, se vuelve a dibujar la curva (el resto lo hace el CSS)
document.addEventListener('yv:tema',()=>{if(TAB==='ajustes')drawCurve()});
// funcionar sin conexión (solo en la web publicada y fuera de marcos)
if('serviceWorker' in navigator&&location.protocol==='https:'&&window.self===window.top)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
