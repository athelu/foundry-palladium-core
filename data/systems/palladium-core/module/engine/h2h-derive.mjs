
// module/engine/h2h-derive.mjs
import { PALLADIUM_CONFIG } from '../config/config.mjs';
import { H2H } from '../config/h2h.mjs';

export function applyH2HProgression(actor) {
  const path = getProperty(actor, 'system.combat.h2h.path') || 'basic';
  const level = getProperty(actor, 'system.level') || 1;
  const cfg = H2H[path]?.levels || {};
  const acc = { actions:0, strike:0, parry:0, dodge:0, rwi:0, pull:0, damage:0, initiative:(actor.system.combat?.initiative||0),
                criticalRanges:new Set(), knockoutRanges:new Set(), deathBlow:false, unlocks:[] };

  for (let L=1; L<=level; L++) {
    const d = cfg[L]; if (!d) continue;
    for (const [k,v] of Object.entries(d)) {
      if (k==='actions') acc.actions+=v;
      else if (k==='strike') acc.strike+=v;
      else if (k==='parry') acc.parry+=v;
      else if (k==='dodge') acc.dodge+=v;
      else if (k==='rwi') acc.rwi+=v;
      else if (k==='pull') acc.pull+=v;
      else if (k==='damage') acc.damage+=v;
      else if (k==='initiative') acc.initiative+=v;
      else if (k==='unlock') acc.unlocks.push(...v);
      else if (k==='critical') v.range.forEach(n=>acc.criticalRanges.add(n));
      else if (k==='knockout') v.range.forEach(n=>acc.knockoutRanges.add(n));
      else if (k==='deathBlow') acc.deathBlow = v.enabled || acc.deathBlow;
      else if (k==='special') {
        actor.flags ??= {}; actor.flags.h2hSpecial ??= {}; Object.assign(actor.flags.h2hSpecial, v);
      }
    }
  }
  // write totals
  setProperty(actor, 'system.combat.h2h.level', level);
  setProperty(actor, 'system.combat.actionsPerRound', acc.actions);
  setProperty(actor, 'system.combat.strike', acc.strike);
  setProperty(actor, 'system.combat.parry', acc.parry);
  setProperty(actor, 'system.combat.dodge', acc.dodge);
  setProperty(actor, 'system.combat.rollWithImpact', acc.rwi);
  setProperty(actor, 'system.combat.pullPunch', acc.pull);
  setProperty(actor, 'system.combat.initiative', acc.initiative);
  actor.system.combat.bonuses = actor.system.combat.bonuses || {};
  actor.system.combat.bonuses.damage = acc.damage;
  actor.system.combat.critical = { range: Array.from(acc.criticalRanges).sort((a,b)=>a-b) };
  actor.system.combat.knockout = { range: Array.from(acc.knockoutRanges).sort((a,b)=>a-b) };
  actor.system.combat.availableActions = (actor.system.combat.availableActions||[]).concat(acc.unlocks);
}
