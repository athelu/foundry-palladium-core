
// data/systems/palladium-core/module/rules/attribute-bonuses.mjs

/**
 * Palladium Attribute Bonus Chart (values for attributes 16..30).
 * Index 0 -> 16, Index 14 -> 30
 */
const RANGE = [16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];

const IQ_SKILL_BONUS_PERCENT = [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16];
const ME_PSIONIC_SAVE         = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8];
const ME_INSANITY_SAVE        = [1,1,2,2,3,4,5,6,7,8,9,10,11,12,13];
const MA_TRUST_INTIMIDATE     = [40,45,50,55,60,65,70,75,80,84,88,92,94,96,97];
const PS_H2H_DAMAGE           = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
const PP_PARRY_DODGE          = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8];
const PP_STRIKE               = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8];
const PE_COMA_DEATH_PERCENT   = [4,5,6,8,10,12,14,16,18,20,22,24,26,28,30];
const PE_MAGIC_POISON_SAVE    = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8];
const PB_CHARM_IMPRESS        = [30,35,40,45,50,55,60,65,70,75,80,83,86,90,92];

/** Map attribute value (number) to index in bonuses table (16..30). */
function idx(val) {
  if (val < 16) return -1;
  if (val > 30) return 14;
  return val - 16;
}

/** Compute all derived bonuses given Actor attributes. */
export function computeAttributeBonuses(attrs) {
  const i = idx(attrs.IQ ?? 10);
  const jME = idx(attrs.ME ?? 10);
  const jMA = idx(attrs.MA ?? 10);
  const jPS = idx(attrs.PS ?? 10);
  const jPP = idx(attrs.PP ?? 10);
  const jPE = idx(attrs.PE ?? 10);
  const jPB = idx(attrs.PB ?? 10);

  const iqSkillOneTime = i >= 0 ? IQ_SKILL_BONUS_PERCENT[i] : 0;

  return {
    iqSkillOneTime,                                    // % one-time bonus added to skills when learned
    me: { psionic: jME >= 0 ? ME_PSIONIC_SAVE[jME] : 0,
          insanity: jME >= 0 ? ME_INSANITY_SAVE[jME] : 0 },
    ma: { trustIntimidatePercent: jMA >= 0 ? MA_TRUST_INTIMIDATE[jMA] : 0 },
    ps: { h2hDamage: jPS >= 0 ? PS_H2H_DAMAGE[jPS] : 0 },
    pp: { parryDodge: jPP >= 0 ? PP_PARRY_DODGE[jPP] : 0,
          strike:     jPP >= 0 ? PP_STRIKE[jPP]      : 0 },
    pe: { comaDeathPercent: jPE >= 0 ? PE_COMA_DEATH_PERCENT[jPE] : 0,
          magicPoisonSave:  jPE >= 0 ? PE_MAGIC_POISON_SAVE[jPE]  : 0 },
    pb: { charmImpressPercent: jPB >= 0 ? PB_CHARM_IMPRESS[jPB]   : 0 }
  };
}

/** Utility: get only the IQ one-time skill bonus for convenience. */
export function getIQSkillBonus(attrs) {
  return computeAttributeBonuses(attrs).iqSkillOneTime;
}
