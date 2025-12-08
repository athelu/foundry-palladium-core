
// module/documents/actor.mjs
import { PALLADIUM_CONFIG } from '../config/config.mjs';
import { applyH2HProgression } from '../engine/h2h-derive.mjs';

export class PalladiumActor extends Actor {
  prepareData() {
    super.prepareData();
    const sys = this.system;
    // Derived IQ score, speed per minute
    sys.derived = sys.derived || {};
    const iq = sys.attributes?.iq?.value ?? 10;
    const spd = sys.attributes?.spd?.value ?? 10;
    const ps = sys.attributes?.ps?.value ?? 10;
    const strong = ps >= PALLADIUM_CONFIG.strengthThresholds.strong;
    sys.derived.iqScore = iq * 10;
    const useMetric = game.settings.get('palladium-core','metricSpeed');
    const perMin = spd * 20;
    sys.derived.runPerMinute = useMetric ? Math.round(perMin * 0.9144) : perMin; // yards→meters approx
    // Carry & lift
    const carry = ps * (strong ? 20 : 10);
    sys.derived.carryCapacity = carry;
    sys.derived.liftCapacity  = carry * 2;

    // Ensure hp/sdc
    sys.hp  = sys.hp  || { value: sys.attributes?.pe?.value || 10, max: sys.attributes?.pe?.value || 10 };
    sys.sdc = sys.sdc || { value: 0, max: 0 };

    // H2H progression tied to character level
    applyH2HProgression(this);

    // Apply Exhausted stacks
    const stacks = (sys.conditions||[]).filter(c=>c.key==='exhausted').length;
    if (stacks>0) {
      sys.combat = sys.combat || {};
      sys.combat.initiative = (sys.combat.initiative||0) + stacks * (PALLADIUM_CONFIG.conditions.exhausted.modifiers.initiative);
      sys.combat.parry = (sys.combat.parry||0) + stacks * (PALLADIUM_CONFIG.conditions.exhausted.modifiers.parry);
      sys.combat.dodge = (sys.combat.dodge||0) + stacks * (PALLADIUM_CONFIG.conditions.exhausted.modifiers.dodge);
      sys.attributes.spd.value = (sys.attributes.spd.value||spd) + stacks * (PALLADIUM_CONFIG.conditions.exhausted.modifiers.spd);
    }
  }
}
