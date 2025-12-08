
// module/config/config.mjs
export const PALLADIUM_CONFIG = {
  attributes: {
    iq: { label: 'Intelligence Quotient (I.Q.)' },
    me: { label: 'Mental Endurance (M.E.)' },
    ma: { label: 'Mental Affinity (M.A.)' },
    ps: { label: 'Physical Strength (P.S.)' },
    pp: { label: 'Physical Prowess (P.P.)' },
    pe: { label: 'Physical Endurance (P.E.)' },
    pb: { label: 'Physical Beauty (P.B.)' },
    spd:{ label: 'Speed (Spd)' }
  },
  strengthThresholds: { strong: 17 },
  attributeBonuses: {
    iq: { skillBonus: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16] },
    me: {
      psionicSave:  [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8],
      insanitySave: [1,1,2,2,3,4,5,6,7,8,9,10,11,12,13]
    },
    ma: { trustIntimidate: [40,45,50,55,60,65,70,75,80,84,88,92,94,96,97] },
    ps: { damageBonus: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15] },
    pp: {
      parryDodge: [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8],
      strike:      [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8]
    },
    pe: {
      comaDeathSave:   [4,5,6,8,10,12,14,16,18,20,22,24,26,28,30],
      magicPoisonSave: [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8]
    },
    pb: { charmImpress: [30,35,40,45,50,55,60,65,70,75,80,83,86,90,92] }
  },
  throwRanges: {
    upTo1lb:   { normal: 50, extraordinary: 200, supernatural: 300 },
    upTo10lb:  { normal: null, extraordinary: 100, supernatural: 200 },
    upTo100lb: { normal: null, extraordinary: 50,  supernatural: 100 },
    dart:        { normal: 30, extraordinary: 60,  supernatural: 100 },
    throwingAxe: { normal: 80, extraordinary: 150, supernatural: 300 },
    javelin:     { normal: 300,extraordinary: 400, supernatural: 500 },
    spear:       { normal: 100,extraordinary: 150, supernatural: 200 },
    knife:       { normal: 40, extraordinary: 80,  supernatural: 200 },
    sword:       { normal: 15, extraordinary: 30,  supernatural: 60 }
  },
  supernaturalDamage: [
    { range:[0,15],  restrained:'1d4',   full:'1d6',   power:'2d6' },
    { range:[16,20], restrained:'1d6',   full:'2d6',   power:'4d6' },
    { range:[21,25], restrained:'2d4',   full:'3d6',   power:'6d6' },
    { range:[26,30], restrained:'2d6',   full:'4d6',   power:'1d4*10' },
    { range:[31,35], restrained:'2d6',   full:'5d6',   power:'1d6*10' },
    { range:[36,40], restrained:'2d6',   full:'6d6',   power:'2d4*10' },
    { range:[41,50], restrained:'2d6',   full:'1d6*10',power:'2d6*10' }
  ],
  conditions: {
    exhausted: { label:'Exhausted', stacking:true, modifiers:{ spd:-2, initiative:-2, parry:-1, dodge:-1, damage:-2 } },
    knockedDown: { label:'Knocked Down' }
  },
  alignments: {
    good:    ['Principled','Scrupulous'],
    selfish: ['Unprincipled','Anarchist'],
    evil:    ['Miscreant','Aberrant','Diabolic']
  },
  skillCategories: [
    'Communications & Performing Arts','Domestic Skills','Espionage Skills','Horsemanship Skills','Medical Skills','Military Skills','Physical Skills','Rogue/Thief Skills','Science Skills','Scholar, Noble & Technical Skills','Weapon Proficiencies','Wilderness Skills'
  ],
  skills: {
    Cryptography: {
      category: 'Communications & Performing Arts', base:15, perLevel:5,
      requires:['Literacy'],
      notes:'Study 2h before attempt; 10min early attempt −30%; rune interpretation −40%'
    },
    Language: {
      category: 'Communications & Performing Arts', base:40, perLevel:5,
      repeatable:true, notes:'Each selection adds a distinct language; native spoken language assumed.'
    },
    Literacy: {
      category: 'Communications & Performing Arts', base:30, perLevel:5,
      notes:'Many tongues lack a written form.'
    },
    Mime: {
      category: 'Communications & Performing Arts', base:30, perLevel:5,
      requires:['Prowl','Sign Language'], notes:'Silent performance quality.'
    }
  },
  h2hPaths: ['basic','expert','martialArts','assassin']
};
