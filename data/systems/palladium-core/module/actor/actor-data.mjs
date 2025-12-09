
// data/systems/palladium-core/module/actor/actor-data.mjs
const fields = foundry.data.fields;
import { computeAttributeBonuses } from "../rules/attribute-bonuses.mjs";

/**
 * Palladium Actor DataModel for Foundry v13
 * - Defines schema for attributes, derived stats, AR, conditions, etc.
 * - Computes derived values (HP, SDC, AR, load, throw ranges, bonuses).
 */
export class PalladiumActorDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      // Primary Palladium attributes
      attributes: new fields.Schema({
        IQ:  new fields.Number({ initial: 10 }),
        ME:  new fields.Number({ initial: 10 }),
        MA:  new fields.Number({ initial: 10 }),
        PS:  new fields.Number({ initial: 10 }),
        PP:  new fields.Number({ initial: 10 }),
        PE:  new fields.Number({ initial: 10 }),
        PB:  new fields.Number({ initial: 10 }),
        SPD: new fields.Number({ initial: 10 })
      }),

      // Derived stats
      hp:  new fields.Schema({
        value: new fields.Number({ initial: 10 }),
        max:   new fields.Number({ initial: 10 })
      }),
      sdc: new fields.Schema({
        value: new fields.Number({ initial: 20 }),
        max:   new fields.Number({ initial: 20 })
      }),

      // Armor & AR
      ar: new fields.Schema({
        natural: new fields.Number({ initial: 0 }),
        worn:    new fields.Number({ initial: 0 }),
        final:   new fields.Number({ initial: 0 }) // computed
      }),

      // Other core bits
      level:      new fields.Number({ initial: 1 }),
      conditions: new fields.Array(new fields.String()),

      // Encumbrance & throwing
      load:  new fields.Schema({
        carry: new fields.Number({ initial: 0 }),
        lift:  new fields.Number({ initial: 0 })
      }),
      throw: new fields.Schema({
        short:  new fields.Number({ initial: 0 }),
        medium: new fields.Number({ initial: 0 }),
        long:   new fields.Number({ initial: 0 })
      }),

      // NEW: Derived bonuses from attributes (IQ, ME, MA, etc.)
      bonuses: new fields.Object()
    };
  }

  /** v13 lifecycle hook (optional) */
  _initialize() {
    // No-op for now
  }

  /**
   * Compute derived values for this Actor:
   * - Load, throw ranges
   * - AR final
   * - HP & SDC max
   * - Attribute-based bonuses
   */
  computeDerived() {
    const A = this.attributes;
    const settings = game.settings.get("palladium-core", "arModel"); // "naturalFirst"|"armorFirst"|"override"

    // Encumbrance & throwing
    this.load = deriveCarryLift(A.PS);
    this.throw = deriveThrowRanges(A.PS);

    // Armor Rating resolution
    this.ar.final = resolveAR(this.ar.natural, this.ar.worn, settings, this.conditions);

    // HP & SDC
    const hpmax = computeHP(A.PE, this.level, this.conditions);
    const sdcmax = computeSDC(this.ar.final, this.conditions);
    this.hp.max = hpmax;
    this.sdc.max = sdcmax;

    // Clamp current values to max
    this.hp.value = Math.min(this.hp.value ?? hpmax, hpmax);
    this.sdc.value = Math.min(this.sdc.value ?? sdcmax, sdcmax);

    // Attribute-derived bonuses (IQ skill bonus, ME saves, PP strike/parry, etc.)
    this.bonuses = computeAttributeBonuses(A);
  }
}

/** --- Rules helpers (keep them isolated for testability) --- */

/**
 * Carry/Lift calculation based on PS
 */
function deriveCarryLift(ps) {
  // Placeholder: implement Palladium PS table logic
  return { carry: ps * 5, lift: ps * 10 };
}

/**
 * Throw ranges based on PS
 */
function deriveThrowRanges(ps) {
  return {
    short: ps,
    medium: Math.floor(ps * 1.5),
    long: ps * 2
  };
}

/**
 * Resolve Armor Rating based on model and conditions
 */
function resolveAR(natural, worn, model, conditions) {
  if (model === "naturalFirst") return Math.max(natural, worn);
  if (model === "armorFirst")  return Math.max(worn, natural);
  if (model === "override")    return worn || natural;
  return Math.max(natural, worn);
}

/**
 * Compute HP based on PE, level, and conditions
 */
function computeHP(pe, level, conditions) {
  const base = 10 + Math.floor((pe - 10) / 2);
  const cond = conditions.includes("Exhausted") ? -2 : 0;
  return Math.max(1, base + level + cond);
}

/**
 * Compute SDC based on AR and conditions
 */
function computeSDC(arFinal, conditions) {
  const base = 20 + arFinal;
  const cond = conditions.includes("KnockedDown") ? -5 : 0;
  return Math.max(0, base + cond);
}
