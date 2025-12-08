
// module/config/h2h.mjs
export const H2H = {
  basic: {
    label: 'Hand to Hand: Basic',
    levels: {
      1:{actions:2,rwi:2,pull:2}, 2:{parry:2,dodge:2}, 3:{unlock:['kick.karate(2d4)','kick.snap(1d6)']}, 4:{actions:1},
      5:{strike:1}, 6:{critical:{range:[19,20]}}, 7:{damage:2}, 8:{unlock:['bodyFlipThrow']}, 9:{actions:1}, 10:{rwi:2,pull:2},
      11:{parry:1,dodge:1}, 12:{strike:1}, 13:{special:{behindCriticalOrKO:true}}, 14:{damage:2}, 15:{actions:1}
    }
  },
  expert: {
    label: 'Hand to Hand: Expert',
    levels: {
      1:{actions:2,rwi:2,pull:2}, 2:{parry:3,dodge:3}, 3:{strike:2}, 4:{actions:1}, 5:{unlock:['kick.karate(2d4)','kick.any(2)']},
      6:{critical:{range:[18,19,20]}}, 7:{unlock:['pairedWeapons']}, 8:{unlock:['bodyFlipThrow','disarm']}, 9:{actions:1},
      10:{damage:3,pull:2}, 11:{knockout:{range:[18,19,20]}}, 12:{parry:2,dodge:2}, 13:{special:{behindTripleOrKO:true}},
      14:{actions:1}, 15:{deathBlow:{enabled:true}}
    }
  },
  martialArts: {
    label: 'Hand to Hand: Martial Arts',
    levels: {
      1:{actions:2,rwi:3,pull:3}, 2:{parry:3,dodge:3,strike:2,unlock:['disarm']}, 3:{unlock:['kick.karate(2d4)','kick.any(4,except:jump)']},
      4:{actions:1}, 5:{unlock:['jumpKick.all']}, 6:{critical:{range:[18,19,20]}}, 7:{unlock:['pairedWeapons']},
      8:{unlock:['leapAttack(critical)']}, 9:{actions:1}, 10:{unlock:['bodyFlipThrow'],initiative:1}, 11:{damage:4},
      12:{parry:2,dodge:2}, 13:{knockout:{range:[18,19,20]}}, 14:{actions:1}, 15:{deathBlow:{enabled:true}}
    }
  },
  assassin: {
    label: 'Hand to Hand: Assassin',
    levels: {
      1:{actions:1,strike:2}, 2:{actions:2}, 3:{rwi:3,pull:3}, 4:{damage:4,unlock:['disarm']}, 5:{actions:1},
      6:{parry:3,dodge:3,unlock:['bodyFlipThrow']}, 7:{knockout:{range:[17,18,19,20]}}, 8:{actions:1},
      9:{unlock:['kick.karate(2d4)','kick.any(2,except:jump)']}, 10:{critical:{range:[19,20]}}, 11:{strike:2},
      12:{deathBlow:{enabled:true}}, 13:{actions:1}, 14:{damage:2}, 15:{strike:2}
    }
  }
};
