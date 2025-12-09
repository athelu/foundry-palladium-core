
// data/systems/palladium-core/module/activities/rolls.mjs
export function installRollAPI() {
  game.palladium = game.palladium ?? {};
  game.palladium.rolls = { rollSkill };
}

export async function rollSkill({ actor, skillItem }) {
  const target = skillItem.system.getEffectivePercent(actor);
  const r = new Roll("1d100").roll({ async: false });
  const success = r.total <= target;

  const content = await renderTemplate(
    "systems/palladium-core/templates/chat/roll.hbs",
    { label: skillItem.name, total: r.total, target, success }
  );

  ChatMessage.create({ speaker: ChatMessage.getSpeaker({ actor }), content });
}
