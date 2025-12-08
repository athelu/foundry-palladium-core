
// module/combat/initiative.mjs
export function rollInitiative(actor){
  const auto = actor.flags?.autoInitiative;
  if (auto) return { total: Infinity, auto:true };
  const r = (new Roll('1d20')).evaluate({async:false}).total + (actor.system.combat?.initiative||0);
  return { total:r };
}
