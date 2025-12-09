
// data/systems/palladium-core/module/actor/sheets/character-sheet.mjs

/**
 * Palladium Character Sheet (v13)
 * - Extends ActorSheetV2 via HandlebarsApplicationMixin
 * - Prepares context (attributes, derived stats, bonuses, skills)
 * - Uses DOM API (no jQuery) for event listeners
 */
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class PalladiumCharacterSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  /** v13-style options */
  static DEFAULT_OPTIONS = {
    id: "palladium-character-sheet",
    classes: ["palladium", "sheet", "actor", "character"],
    window: { resizable: true, title: "Palladium.CharacterSheetTitle" },
    position: { width: 720, height: 600 },
    template: "systems/palladium-core/templates/actor/character.hbs"
  };

  /**
   * Prepare data for the Handlebars template.
   * v13: DocumentSheetV2 provides `document`, `actor`, `token` in the base context.
   */
  async _prepareContext(options) {
    const ctx = await super._prepareContext(options);

    // Ensure derived values are up-to-date (HP/SDC/AR/bonuses, etc.)
    this.actor.system.computeDerived();

    // Expose commonly used fields to the template
    ctx.attributes  = this.actor.system.attributes;
    ctx.hp          = this.actor.system.hp;
    ctx.sdc         = this.actor.system.sdc;
    ctx.ar          = this.actor.system.ar;
    ctx.conditions  = this.actor.system.conditions ?? [];
    ctx.bonuses     = this.actor.system.bonuses ?? {};

    // Items
    ctx.skills = this.actor.items.filter(i => i.type === "skill");

    return ctx;
  }

  /**
   * v13: html is a plain DOM element (no jQuery).
   * Attach click listeners for skill roll buttons.
   */
  activateListeners(html) {
    super.activateListeners(html);

    // Roll skill buttons in the skills tab
    const rollBtns = html.querySelectorAll("[data-action='roll-skill']");
    rollBtns.forEach(btn => {
      btn.addEventListener("click", ev => {
        const itemId = ev.currentTarget?.dataset?.itemId;
        if (!itemId) return;
        const skillItem = this.actor.items.get(itemId);
        if (skillItem && game?.palladium?.rolls?.rollSkill) {
          game.palladium.rolls.rollSkill({ actor: this.actor, skillItem });
        }
      });
    });
  }
}
