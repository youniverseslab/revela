/* Revela · historial: deshacer y rehacer */
/* ---------- historial ---------- */
const snap=d=>JSON.stringify({ratio:d.ratio,cw:d.cw,ch:d.ch,bg:d.bg,adj:d.adj,wh:d.wh,curve:d.curve,hsl:d.hsl,duo:d.duo,look:d.look,lookAmt:d.lookAmt,fx:d.fx,frame:d.frame,layers:d.layers,sel:d.sel},(k,v)=>k[0]==='_'?undefined:v);
function save(d=cur()){if(!d)return;d.hist.push(snap(d));if(d.hist.length>60)d.hist.shift();d.fut=[];d.isSample=false}
function undo(){const d=cur();if(!d||!d.hist.length)return;d.fut.push(snap(d));Object.assign(d,JSON.parse(d.hist.pop()));after()}
function redo(){const d=cur();if(!d||!d.fut.length)return;d.hist.push(snap(d));Object.assign(d,JSON.parse(d.fut.pop()));after()}

