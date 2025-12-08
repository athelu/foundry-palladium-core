
// module/documents/item.mjs
export class PalladiumItem extends Item {
  prepareData() {
    super.prepareData();
    const sys = this.system;
    if (this.type === 'skill') {
      const base = sys.base ?? 0;
      const perLevel = sys.perLevel ?? 0;
      const level = this.actor?.system?.level ?? 0;
      const mods = (sys.modifiers||[]).reduce((s,m)=>s+(m.value||0),0);
      sys.current = base + (perLevel * level) + mods + (sys.bonus||0);
    }
  }
}
