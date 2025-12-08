
// module/combat/strike.mjs
export function rollStrike(attacker){
  const nat = (new Roll('1d20')).evaluate({async:false}).total;
  const total = nat + (attacker.system.combat?.strike||0);
  const miss = total<=4;
  return { nat, total, miss };
}
