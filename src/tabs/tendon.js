/* Log tab: the Tendon block panel (heavy isometric holds for elbows and shoulders). */
import { esc } from "../core/util.js";
import { TENDON } from "../data/rules.js";
import { TENDON_EX, nextTendon } from "../logic/tendon.js";

export function tendonPanel(d){
  const tb = d.tb, n = nextTendon(), sets = tb.planSets || TENDON.sets;
  const scheme = sets+"×"+TENDON.reps+" holds · "+TENDON.hold+" s on / "+TENDON.relax+" s off";
  let h = '<div class="panel"><div class="spread"><h2>Tendon block</h2><label class="check"><input type="checkbox" id="f-tbdone"'+(tb.done?' checked':'')+'> Did tendon block</label></div>';
  if (!tb.done){
    h += '<p class="hint" style="margin:0">'+(tb.plan ? 'Planned today: ' : 'Optional: ')+esc(scheme)+', about 10 min. '+esc(n.target.why)+' Tick when you start.</p></div>';
    return h;
  }
  h += '<p class="hint"><b>'+esc(scheme)+'.</b> '+esc(n.target.why)+' Rest about '+TENDON.setRest+' s between sets. Best done as its own short session 6 h away from climbing or lifting; straight after a session is fine when it wasn\'t hard on the elbows.</p>'+
    (n.painFlag ? '<p class="hint" style="color:var(--warn)">'+esc(n.painFlag)+'</p>' : '');
  TENDON_EX.forEach(e=>{
    const x = tb.ex[e.k] || {w:"", sets:"", rpe:""}, nx = n.ex[e.k];
    h += '<div class="lcard" style="--tc:var(--t-other)"><div class="spread"><b>'+esc(e.name)+'</b><span class="hint">'+esc(nx.why)+(nx.w!==""?' · plan '+esc(nx.w)+' '+esc(e.unit):'')+'</span></div>'+
      '<p class="hint" style="margin:4px 0">'+esc(e.how)+'</p>'+
      '<div class="grid3"><label class="f">Load ('+esc(e.unit)+')<input type="number" step="0.5" inputmode="decimal" data-te="'+e.k+'" data-tk="w" value="'+esc(x.w)+'"></label>'+
      '<label class="f">Sets done (of '+sets+')<input type="number" inputmode="numeric" data-te="'+e.k+'" data-tk="sets" value="'+esc(x.sets)+'"></label>'+
      '<label class="f">Effort 0–10<input type="number" min="0" max="10" inputmode="numeric" data-te="'+e.k+'" data-tk="rpe" value="'+esc(x.rpe)+'" placeholder="hardest hold"></label></div>'+
      '<div class="row"><button class="btn small primary" data-act="tset" data-k="'+e.k+'">Hold timer · 1 set</button></div></div>';
  });
  h += '<label class="f">Worst elbow or shoulder pain, 0–10<input type="number" min="0" max="10" inputmode="numeric" id="f-tpain" value="'+esc(tb.pain)+'"></label>'+
    '<p class="hint">Up to 3–5 that settles by the next morning is fine. Above '+TENDON.painDown+', or sore the next day, and the app cuts load next time.</p></div>';
  return h;
}
