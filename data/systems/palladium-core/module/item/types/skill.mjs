
// data/systems/palladium-core/module/item/types/skill.mjs

const fields = foundry.data.fields;
import { sumModifiers } from "../../utils/math.mjs";

/**
 * Palladium Skill DataModel (v13)
 * - Frozen one-time IQ bonus (iqApplied/iqBonus)
 * - Level progression
 * - Optional situational modifiers
 */
export class PalladiumSkillDataModel extends foundry.abstract.TypeDataModel {
  /** System schema for Skill items */
  static defineSchema() {
    return {
      // Classification & governing attributes (for future expansion)
      category:  new fields.String({ initial: "Technical" }),
      governs:   new fields.Array(new fields.String(), { initial: ["IQ"] }),

      // Base chance & per-level increase
      base:      new fields.Number({ initial: 30, min: 0, max: 98 }),
      perLevel:  new fields.Number({ initial: 5,  min: 0, max: 25 }),

      // Training state & prerequisites
      trained:   new fields.Boolean({ initial: true }),
      prereqs:   new fields.Array(new fields.String()),

      // Situational modifiers: { source, value, type }
      modifiers: new fields.Array(new fields.Object()),

      // 🔒 One-time IQ bonus, frozen at learn-time (embed)
      iqApplied: new fields.Boolean({ initial: false }),
      iqBonus:   new fields.Number({ initial: 0, min: 0, max: 30 })
    };
  }

  /**
   * Compute the effective skill % for the owning Actor.
   * Formula: base + (frozen IQ one-time) + perLevel*level + situational
   * Clamped to [1, 98] as typical for Palladium-style skills.
   */
  getEffectivePercent(actor) {
    const sys = actor.system;
    const level = sys?.level ?? 1;

    // Level progression
    const levelBonus = level * this.perLevel;

    // Situational modifiers (from item, actor conditions, etc.)
    const situational = sumModifiers(this.modifiers, actor);

    // 🔒 One-time IQ bonus (persisted on the item when embedded)
    const iqOneTime = (this.iqApplied && Number(this.iqBonus)) || 0;

    // (Optional) ongoing attribute-driven bonuses are NOT added here by design.
    // Palladium skills typically use IQ as a one-time bonus; other attributes
    // affect saves/combat/percentages outside of raw skill chance.
    // If you later decide to add ongoing attr bonuses, compute them here:
    // const attr = attributeBonusAccumulator(sys.attributes, this.governs);

    const total = this.base + iqOneTime + /* attr */ 0 + levelBonus + situational;
    return Math.clamp(total, 1, 98);
  }
}

/** --------------------------------------------------------------
 * Optional helper: ongoing attribute-driven bonuses for skills.
 * Not used right now (kept at 0 to honor Palladium one-time IQ).
 * -------------------------------------------------------------- */
function attributeBonusAccumulator(attrs, keys) {
  // Placeholder table (all 0). If you enable ongoing bonuses later,
  // fill with your mappings and return the sum for governing attributes.
  const table = { IQ: 0, ME: 0, MA: 0, PS: 0, PP: 0, PE: 0, PB: 0, SPD: 0 };
  return (keys ?? []).map(k => (table[k] ?? 0)).reduce((a, b) => a + b, 0);
}
