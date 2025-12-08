
// module/combat/defense.mjs
export function defend(defender, attackerStrike, type='parry'){
  const bonus = defender.system.combat?.[type]||0;
  const roll = (new Roll('1d20')).evaluate({async:false}).total + bonus;
  const success = roll >= attackerStrike; // ties favor defender
  const consumes = (type!=='parry' || !hasH2HTraining(defender));
  return { type, roll, success, consumes };
}
function hasH2HTraining(defender){ return !!defender.system?.combat?.h2h?.path; }
