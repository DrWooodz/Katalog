/* Tendon block: heavy isometric holds for the elbow and shoulder (TENDON_EX), their progression (nextTendon) and new drafts. */
import { deloadOn, sorted } from "../core/state.js";
import { num } from "../core/util.js";
import { TENDON } from "../data/rules.js";

/* the exercises: key, name, what the load means, load step (lb), how to do it */
export const TENDON_EX = [
  {k:"lock", short:"Lock-off", name:"Lock-off 90°", unit:"added lb", step:5, how:"Hold the top of a pull-up with elbows at 90°, both arms or one arm assisted. Add weight until a 3 s hold is hard."},
  {k:"flex", short:"Wrist flex", name:"Wrist flexion / pronation iso", unit:"lb", step:5, how:"Palm up, hold a dumbbell or an off-centre lever still against flexion and pronation. Loads the inside-elbow tendons."},
  {k:"er", short:"ER", name:"External rotation 90/90 iso", unit:"lb", step:2.5, how:"Upper arm out to the side, elbow at 90°, hold a cable or band against external rotation. Rotator cuff."}
];
export const tendonHist = () => sorted().filter(s=>s.tb && s.tb.done);
/* effort aimed at today: a ramp for the first sessions and in deload weeks, then rpeLo-rpeHi */
export function tendonTarget(){
  const n = tendonHist().length;
  if (deloadOn()) return {lo:TENDON.rampRpe, hi:TENDON.rampRpe, why:"Deload week: hold about "+TENDON.rampRpe+"/10."};
  if (n < TENDON.rampSessions) return {lo:TENDON.rampRpe, hi:TENDON.rampRpe, why:"Session "+(n+1)+" of "+TENDON.rampSessions+" ramp-in: find loads that feel about "+TENDON.rampRpe+"/10 for a 3 s hold."};
  return {lo:TENDON.rpeLo, hi:TENDON.rpeHi, why:"Each 3 s hold at "+TENDON.rpeLo+"–"+TENDON.rpeHi+"/10: near max, never to failure."};
}
export function nextTendon(){
  const H = tendonHist(), tgt = tendonTarget();
  const out = {target:tgt, ex:{}, painFlag:""};
  const pain = H.length ? num(H[0].tb.pain) : null;
  TENDON_EX.forEach(e=>{
    const last = H.map(s=>s.tb.ex && s.tb.ex[e.k]).find(x=>x && num(x.sets));
    if (!last){ out.ex[e.k] = {w:"", why:"No log yet. Start light and find the load."}; return; }
    const w = num(last.w)||0, s = num(last.sets)||0, r = num(last.rpe);
    if (pain!=null && pain>TENDON.painDown) out.ex[e.k] = {w:Math.max(0, w-e.step), why:"One step down (pain "+pain+"/10 last time)"};
    else if (r!=null && r>=TENDON.rpeDown) out.ex[e.k] = {w:Math.max(0, w-e.step), why:"Last time hit "+r+"/10: one step down"};
    else if (s>=TENDON.sets && r!=null && r<=TENDON.rpeUp && tgt.hi>TENDON.rampRpe) out.ex[e.k] = {w:w+e.step, why:"Last time "+s+"×"+TENDON.reps+" at "+r+"/10: +"+e.step+" lb"};
    else out.ex[e.k] = {w, why:"Same load"+(r!=null?" (last "+r+"/10)":"")};
  });
  if (pain!=null && pain>TENDON.painDown) out.painFlag = "Elbow/shoulder pain "+pain+"/10 last time: loads one step down. Sore the next day too: skip a session.";
  return out;
}
export function newTendon(done){
  const n = nextTendon(), sets = deloadOn() ? TENDON.deloadSets : TENDON.sets, ex = {};
  TENDON_EX.forEach(e=>{ ex[e.k] = {w:n.ex[e.k].w, sets:"", rpe:""}; });
  return {done:!!done, plan:false, planSets:sets, ex, pain:""};
}
