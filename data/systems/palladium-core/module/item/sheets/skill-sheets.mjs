
// data/systems/palladium-core/module/item/sheets/skill-sheet.mjs
const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export class PalladiumSkillSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    id: "palladium-skill-sheet",
    classes: ["palladium", "sheet", "item", "skill"],
    window: { resizable: true, title: "Palladium.SkillSheetTitle" },
    position: { width: 540, height: 420 },
    template: "systems/palladium-core/templates/item/skill.hbs"
  };

  activateListeners(html) {
    super.activateListeners(html);
    const btn = html.querySelector("[data-action='test-skill']");
    if (btn) btn.addEventListener("click", _ => {
      const actor = this.item.parent; // owning actor if embedded
      if (actor) game.palladium.rolls.rollSkill({ actor, skillItem: this.item });
    });
  }
}