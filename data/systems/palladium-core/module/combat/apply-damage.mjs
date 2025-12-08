
// module/combat/apply-damage.mjs
export function applyDamage(target, { damage, strikeTotal, armor }){
  // Natural AR check
  const natAR = target.system.combat?.naturalAR||0;
  if (natAR>0 && strikeTotal<=natAR) return { to:'naturalAR', absorbed:true };
  // Armor AR
  if (armor){
    const ar = armor.system.ar||0;
    if (strikeTotal<=ar){
      const v = Math.max(0, (armor.system.sdc.value||0) - damage);
      armor.system.sdc.value = v;
      if (v===0) armor.system.ar = 0;
      return { to:'armor', armorSDC:v };
    }
  }
  // Body SDC then HP
  const sdcBefore = target.system.sdc.value||0;
  const sdcAfter  = max0(sdcBefore - damage);
  const overflow  = Math.max(0, damage - sdcBefore);
  target.system.sdc.value = sdcAfter;
  if (overflow>0){
    target.system.hp.value = max0((target.system.hp.value||0) - overflow);
  }
  let state = null;
  if (target.system.hp.value===0) state = 'coma';
  if (target.system.hp.value<0)   state = 'dead';
  return { to: overflow>0?'hp':'sdc', hp:target.system.hp.value, sdc:target.system.sdc.value, state };
}
function max0(n){ return n<0?0:n; }
