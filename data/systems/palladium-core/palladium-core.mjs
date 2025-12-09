
// data/systems/palladium-core/palladium-core.mjs
import { PalladiumActorDataModel } from "./module/actor/actor-data.mjs";
import { PalladiumSkillDataModel } from "./module/item/types/skill.mjs";
import { PalladiumCharacterSheet } from "./module/actor/sheets/character-sheet.mjs";
import { PalladiumSkillSheet } from "./module/item/sheets/skill-sheet.mjs";
import { registerSystemSettings } from "./module/config/settings.mjs";
import { getIQSkillBonus } from "./module/rules/attribute-bonuses.mjs";

Hooks.on("preCreateItem", (item, data, options, userId) => {
  // Only for embedded Skill items created on an Actor
  const actor = item.parent;
  if (!actor || item.type !== "skill") return;

  const sys = data.system ?? {};
  if (sys.iqApplied) return; // already persisted

  // Compute one-time IQ bonus from actor attributes
  const iqBonus = getIQSkillBonus(actor.system.attributes);
  data.system = { ...sys, iqBonus, iqApplied: true };
});

Hooks.once("init", async function () {
  console.log("palladium-core | Initializing v13 core");

  // v13: Register system data models for Actor and Item "system" data.
  // Prefer TypeDataModel over template.json for schema, validation, migration. [7](https://www.youtube.com/watch?v=gTLZOwdnt8I)[8](https://www.youtube.com/watch?v=rh1GoNx_5tI)
  CONFIG.Actor.systemModel = PalladiumActorDataModel;
  CONFIG.Item.systemModels = CONFIG.Item.systemModels ?? {};
  CONFIG.Item.systemModels["skill"] = PalladiumSkillDataModel;

  // Register sheets via v13 collections. [4](https://foundryvtt.com/api/classes/foundry.documents.collections.Actors.html)[5](https://foundryvtt.com/api/v13/classes/foundry.documents.collections.Items.html)
  Actors.registerSheet("palladium-core", PalladiumCharacterSheet, { types: ["character"], makeDefault: true });
  Items.registerSheet("palladium-core", PalladiumSkillSheet, { types: ["skill"], makeDefault: true });

  // System settings: AR resolution model, MDC toggle, attribute bonus table source.
  registerSystemSettings();

  // Load Handlebars partials/templates using v13 namespaced loader. [3](https://github.com/GamerFlix/foundryvtt-api-guide/blob/main/advanced_api_guide.md)
  const { loadTemplates } = foundry.applications.handlebars;
  await loadTemplates([
    "systems/palladium-core/templates/actor/character.hbs",
    "systems/palladium-core/templates/item/skill.hbs",
    "systems/palladium-core/templates/chat/roll.hbs"
  ]);
});
