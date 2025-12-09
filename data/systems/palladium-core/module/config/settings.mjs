
// data/systems/palladium-core/module/config/settings.mjs
export function registerSystemSettings() {
  game.settings.register("palladium-core", "arModel", {
    name: "Armor Rating Model",
    scope: "world", config: true, type: String, default: "naturalFirst",
    choices: { naturalFirst: "Natural first", armorFirst: "Armor first", override: "Armor overrides" }
  });
  game.settings.register("palladium-core", "useMDC", {
    name: "Enable Mega-Damage (MDC) rules",
    scope: "world", config: true, type: Boolean, default: false
  });
  game.settings.register("palladium-core", "attributeBonusTable", {
    name: "Attribute Bonus Table Source",
    scope: "world", config: true, type: String, default: "core",
    choices: { core: "Core defaults", rifts: "Rifts add-on", custom: "Custom" }
  });
}
