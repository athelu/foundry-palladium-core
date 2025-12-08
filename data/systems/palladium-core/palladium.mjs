
// palladium.mjs
import { PALLADIUM_CONFIG } from './module/config/config.mjs';
import { PalladiumActor } from './module/documents/actor.mjs';
import { PalladiumItem } from './module/documents/item.mjs';
import { registerHooks } from './module/hooks/register-hooks.mjs';

export const SYSTEM_ID = 'palladium-core';

Hooks.once('init', async function() {
  console.log('Initializing Palladium Core');
  game.palladium = game.palladium || {};
  game.palladium.config = PALLADIUM_CONFIG;

  // Register document classes
  CONFIG.Actor.documentClass = PalladiumActor;
  CONFIG.Item.documentClass = PalladiumItem;

  // Register settings (yards/meters toggle)
  game.settings.register(SYSTEM_ID, 'metricSpeed', {
    name: 'Use meters for speed display',
    scope: 'world', config: true, type: Boolean, default: false
  });
});

Hooks.once('ready', async function() {
  registerHooks();
});
