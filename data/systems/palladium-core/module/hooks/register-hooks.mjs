
// module/hooks/register-hooks.mjs
import { applyH2HProgression } from '../engine/h2h-derive.mjs';

export function registerHooks(){
  Hooks.on('updateActor', (actor, changes)=>{
    const lvl = changes?.system?.level; if (lvl===undefined) return;
    actor.updateSource({ system: { combat: { h2h: { level: lvl } } } });
    applyH2HProgression(actor);
  });
  Hooks.on('ready', ()=>{
    for (const a of game.actors.contents) {
      const lvl = a.system.level||1;
      a.updateSource({ system: { combat: { h2h: { level: lvl } } } });
      applyH2HProgression(a);
    }
  });
}
