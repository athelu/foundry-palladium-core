
// module/combat/damage.mjs
export function computeDamage(attacker, weaponFormula, context={}){
  const base = (new Roll(weaponFormula||'1d4')).evaluate({async:false}).total;
  const bonus = (attacker.system.combat?.bonuses?.damage||0) + (context.psBonus||0) + (context.weaponBonus||0);
  let total = base + bonus;
  if (context.crit==='double') total *= 2;
  if (context.crit==='triple') total *= 3;
  return total;
}
