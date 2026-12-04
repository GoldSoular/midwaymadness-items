const ITEMS = {
 "Aether Lens": {
  "type": "Magical",
  "tier": null,
  "lore": "Polished with the incantation of his final breath, the gift of a dying mage to his sickly son.",
  "stats": [
   [
    "300",
    "Mana"
   ],
   [
    "2.5",
    "Mana Regeneration"
   ],
   [
    "200",
    "Cast Range"
   ]
  ],
  "cost": 2100,
  "abilities": []
 },
 "Ballista": {
  "type": "Neutral",
  "tier": "5",
  "lore": "A simple design much improved by a master smith's loving hand.",
  "stats": [
   [
    "250",
    "Attack Range (Ranged Only)"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Knockback",
    "target": "Passive",
    "desc": "Knocks back enemies 50 distance and deals 50 pure damage with every attack.",
    "traits": [
     [
      "Knockback Distance",
      "50"
     ],
     [
      "Knockback Duration",
      "0.2"
     ],
     [
      "Damage",
      "50"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Book of the Dead": {
  "type": "Neutral Artifact",
  "tier": "4",
  "lore": "A record of the final reckoning. With one page torn out.",
  "stats": [],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Demonic Archer (Book of the Dead)",
    "target": "No Target",
    "desc": "The Archer has a basic dispel ability with a slow, and a passive movement speed aura.   }}",
    "traits": [
     [
      "Number of Warriors",
      "2"
     ],
     [
      "Number of Archers",
      "2"
     ],
     [
      "Duration",
      "65"
     ]
    ],
    "cd": "75",
    "mana": "0"
   }
  ]
 },
 "Boots of Speed": {
  "type": "Miscellaneous",
  "tier": null,
  "lore": "Fleet footwear, increasing movement.",
  "stats": [
   [
    "45",
    "Movement Speed"
   ]
  ],
  "cost": 500,
  "abilities": []
 },
 "Bracer": {
  "type": "Accessories",
  "tier": null,
  "lore": "The bracer is a common choice to toughen up defenses and increase longevity.",
  "stats": [
   [
    "5",
    "Strength"
   ],
   [
    "2",
    "Agility"
   ],
   [
    "2",
    "Intelligence"
   ],
   [
    "50",
    "Health"
   ],
   [
    "0.75",
    "Health Regeneration"
   ]
  ],
  "cost": 505,
  "abilities": []
 },
 "Broadsword": {
  "type": "Equipment",
  "tier": null,
  "lore": "The classic weapon of choice for knights, this blade is sturdy and reliable for slaying enemies.",
  "stats": [
   [
    "15",
    "Damage"
   ]
  ],
  "cost": 1000,
  "abilities": []
 },
 "Broom Handle": {
  "type": "Neutral",
  "tier": "1",
  "lore": "The surprisingly dangerous creation of an apprentice sorcerer with a strange fondness for brooms.",
  "stats": [
   [
    "50",
    "Attack Range (Melee Only)"
   ],
   [
    "8",
    "Damage"
   ],
   [
    "4",
    "Armor"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Chasm Stone": {
  "type": "Miscellaneous",
  "tier": null,
  "lore": "",
  "stats": [
   [
    "40",
    "Aoe Radius"
   ]
  ],
  "cost": 900,
  "abilities": []
 },
 "Crystalys": {
  "type": "Weapons",
  "tier": null,
  "lore": "A blade forged from rare crystals, it seeks weak points in enemy armor.",
  "stats": [
   [
    "32",
    "Damage"
   ]
  ],
  "cost": 2000,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Crystalys Critical Strike",
    "target": "Passive",
    "desc": "The wielder's attacks have a chance to inflict critical damage.",
    "traits": [
     [
      "Proc Chance",
      "30%"
     ],
     [
      "Critical Damage",
      "160%"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Dagon 5": {
  "type": "Magical",
  "tier": null,
  "lore": "A lesser wand that grows in power the longer it is used, it brings magic to the fingertips of the user.",
  "stats": [
   [
    "10",
    "Strength"
   ],
   [
    "10",
    "Agility"
   ],
   [
    "10",
    "Intelligence"
   ],
   [
    "240",
    "Health"
   ],
   [
    "450",
    "Mana"
   ],
   [
    "180",
    "Cast Range"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Energy Burst",
    "target": "Unit",
    "desc": "Emits a powerful burst of magical damage upon a targeted enemy unit, dealing great damage. Instantly kills illusions.",
    "traits": [
     [
      "Effect Delay",
      "0"
     ],
     [
      "Damage",
      "800"
     ]
    ],
    "cd": "15",
    "mana": "200"
   }
  ]
 },
 "Desolator": {
  "type": "Weapons",
  "tier": null,
  "lore": "A wicked weapon, used in torturing political criminals.",
  "stats": [
   [
    "55",
    "Damage"
   ]
  ],
  "cost": 3500,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Corruption",
    "target": "Passive",
    "desc": "The wielder's successful attack applies an armor reduction debuff on the affected enemy unit.",
    "traits": [
     [
      "Armor Reduction",
      "6"
     ],
     [
      "Duration",
      "7"
     ]
    ],
    "cd": null,
    "mana": null
   },
   {
    "kind": "Passive",
    "name": "Desolator Soul Stealer wikiasset",
    "target": "Passive",
    "desc": "Increases the item's bonus attack damage per debuff-affected enemy hero killed by Corruption.",
    "traits": [
     [
      "Max Stacks",
      "30"
     ],
     [
      "Stack per Kill",
      "2"
     ],
     [
      "Attack Damage Bonus per Stack",
      "1"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Dragon Lance": {
  "type": "Armaments",
  "tier": null,
  "lore": "The forward charge of the wyvern host grants no quarter.",
  "stats": [
   [
    "10",
    "Strength"
   ],
   [
    "15",
    "Agility"
   ],
   [
    "130",
    "Attack Range (Ranged Only)"
   ],
   [
    "25",
    "Attack Range (Melee Only)"
   ]
  ],
  "cost": 2000,
  "abilities": []
 },
 "Elven Tunic": {
  "type": "Neutral",
  "tier": "3",
  "lore": "Even simple items of elven make it seem imbued with inexplicable efficacy.",
  "stats": [
   [
    "16%",
    "Evasion"
   ],
   [
    "7%",
    "Movement Speed"
   ],
   [
    "26",
    "Attack Speed"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Enchanted Quiver": {
  "type": "Neutral",
  "tier": "3",
  "lore": "A graceful gift blessed by the goddess of the hunt.",
  "stats": [
   [
    "75",
    "Attack Range (Ranged Only)"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Certain Strike",
    "target": "Passive",
    "desc": "Empowers your next attack with 250 bonus magical damage and True_Strike. Ranged Attackers have +350 bonus range for the attack.",
    "traits": [
     [
      "Attack Range Bonus",
      "350"
     ],
     [
      "Damage",
      "250"
     ]
    ],
    "cd": "4",
    "mana": null
   }
  ]
 },
 "Fairy's Trinket": {
  "type": "Neutral",
  "tier": "1",
  "lore": "A small token imbued with the fortune of the fae in recognition of an intriguing display of mortal kindness.",
  "stats": [
   [
    "50",
    "Health"
   ],
   [
    "5%",
    "Spell Amplification"
   ],
   [
    "5%",
    "Mana Loss Reduction"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Falcon Blade": {
  "type": "Accessories",
  "tier": null,
  "lore": "An enchanted blade that long ago raised a hopeless urchin from pauper to king.",
  "stats": [
   [
    "200",
    "Health"
   ],
   [
    "1.8",
    "Mana Regeneration"
   ],
   [
    "14",
    "Damage"
   ]
  ],
  "cost": 1125,
  "abilities": []
 },
 "Force Boots": {
  "type": "Neutral",
  "tier": "5",
  "lore": "Elusive marvels never successfully studied for proper classification in the archives.",
  "stats": [
   [
    "30",
    "Health Regeneration"
   ],
   [
    "115",
    "Movement Speed"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Force",
    "target": "Unit",
    "desc": "Dispels the user and pushes them 750 units in the direction they are facing.",
    "traits": [
     [
      "Push Distance",
      "750"
     ],
     [
      "Push Duration",
      "0.5"
     ]
    ],
    "cd": "8",
    "mana": "75"
   },
   {
    "kind": "Passive",
    "name": "Speed Unlock",
    "target": "Passive",
    "desc": "Completely removes the speed limit for the wearer.",
    "traits": [],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Force Staff": {
  "type": "Support",
  "tier": null,
  "lore": "Allows you to manipulate others, for good or evil.",
  "stats": [
   [
    "10",
    "Intelligence"
   ],
   [
    "175",
    "Health"
   ]
  ],
  "cost": 2200,
  "abilities": [
   {
    "kind": "Active",
    "name": "Force Staff Force",
    "target": "Unit",
    "desc": "Pushes the target unit in the direction they are facing. Has a higher cast range when cast on an enemy. Roshan cannot be moved. Attempting to do so wastes the mana and cooldown.",
    "traits": [
     [
      "Push Distance",
      "600"
     ],
     [
      "Push Duration",
      "0.5"
     ]
    ],
    "cd": "19",
    "mana": "150"
   }
  ]
 },
 "Giant's Ring": {
  "type": "Neutral Artifact",
  "tier": "4",
  "lore": "Prized procurement of an otherwise unremarkable ruler of Elze who abdicated his position and vanished.",
  "stats": [],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Giant's Foot",
    "target": "Passive",
    "desc": "Can path over any terrain and deals 100% of your strength per second to units you are standing ontop of. When crafted with the Dormant Curio, the strength as damage per second is increased by .",
    "traits": [
     [
      "Model Size Increase",
      "60%"
     ],
     [
      "Damage Radius",
      "100"
     ],
     [
      "Strength as Damage per Second",
      "100%"
     ],
     [
      "Aura Linger Duration",
      "0.5"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Glimmer Cape": {
  "type": "Support",
  "tier": null,
  "lore": "The stolen cape of a master illusionist.",
  "stats": [
   [
    "20%",
    "Magic Resistance"
   ]
  ],
  "cost": 2150,
  "abilities": [
   {
    "kind": "Active",
    "name": "Glimmer",
    "target": "Unit",
    "desc": "Applies a buff that periodically turns the target invisible and phased over the duration, even if the invisibility gets broken. Grants the target a magical damage barrier for the whole duration. Depleting the barrier does not prematurely end the ability. Inceases the target's movement speed during the invisibility phases, but not during the fade delay.",
    "traits": [
     [
      "Fade Delay",
      "0.5"
     ],
     [
      "Duration",
      "5"
     ]
    ],
    "cd": "15",
    "mana": "125"
   }
  ]
 },
 "Havoc Hammer": {
  "type": "Neutral",
  "tier": "4",
  "lore": "",
  "stats": [
   [
    "14",
    "Strength"
   ],
   [
    "16",
    "Damage"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Havoc",
    "target": "No Target",
    "desc": "Pulls enemies in a 400 range around you, slowing them by 50% for 3 seconds and dealing 175 + 1.5x your str as magical damage.",
    "traits": [
     [
      "Radius",
      "400"
     ],
     [
      "Pull Distance",
      "100"
     ],
     [
      "Base Damage",
      "175"
     ],
     [
      "Strength as Damage Bonus Multiplier",
      "1.5"
     ],
     [
      "Move Speed Slow",
      "50%"
     ],
     [
      "Attack Speed Slow",
      "50"
     ],
     [
      "Pull Duration",
      "0.2"
     ],
     [
      "Slow Duration",
      "3"
     ]
    ],
    "cd": "10",
    "mana": null
   }
  ]
 },
 "Helm of Iron Will": {
  "type": "Equipment",
  "tier": null,
  "lore": "The helmet of a legendary warrior who fell in battle.",
  "stats": [
   [
    "4",
    "Armor"
   ],
   [
    "4",
    "Health Regeneration"
   ]
  ],
  "cost": 975,
  "abilities": []
 },
 "Hyperstone": {
  "type": "Secret",
  "tier": null,
  "lore": "A mystical, carved stone that boosts the fervor of the holder.",
  "stats": [
   [
    "60",
    "Attack Speed"
   ]
  ],
  "cost": 2000,
  "abilities": []
 },
 "Kaya": {
  "type": "Armaments",
  "tier": null,
  "lore": "The staff of a renowned sorceress, lost for countless millennia.",
  "stats": [
   [
    "16",
    "Intelligence"
   ],
   [
    "6%",
    "Spell Amplification"
   ],
   [
    "20%",
    "Mana Regeneration Amplification"
   ]
  ],
  "cost": 2000,
  "abilities": []
 },
 "Keen Optic": {
  "type": "Neutral",
  "tier": "1",
  "lore": "Stolen from a tinker's shop ages ago, this handy lens has seen service to many owners.",
  "stats": [
   [
    "75",
    "Cast Range"
   ],
   [
    "1.25",
    "Mana Regeneration"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Khanda": {
  "type": "Magical",
  "tier": null,
  "lore": "A blade sharp enough to slice through magic itself.",
  "stats": [
   [
    "450",
    "Health"
   ],
   [
    "7",
    "Health Regeneration"
   ],
   [
    "450",
    "Mana"
   ],
   [
    "3",
    "Mana Regeneration"
   ],
   [
    "8",
    "Agility"
   ],
   [
    "8",
    "Strength"
   ],
   [
    "8",
    "Intelligence"
   ]
  ],
  "cost": 5600,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Khanda Empower Spell",
    "target": "Passive",
    "desc": "The next unit targeted ability the wielder casts deals additional magical damage in a separate instance, and debuffs the target, applying Break and slowing their movement speed.",
    "traits": [
     [
      "Damage",
      "250"
     ],
     [
      "Move Speed Slow",
      "30%"
     ],
     [
      "Duration",
      "4"
     ]
    ],
    "cd": "9",
    "mana": null
   }
  ]
 },
 "Mage Slayer": {
  "type": "Weapons",
  "tier": null,
  "lore": "Forged by a secret order in The Third Age of Praxa'cia to fell the False King.",
  "stats": [
   [
    "18%",
    "Magic Resistance"
   ],
   [
    "5.5",
    "Health Regeneration"
   ],
   [
    "2.5",
    "Mana Regeneration"
   ],
   [
    "12",
    "Damage"
   ]
  ],
  "cost": 3100,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Mage Slayer",
    "target": "Passive",
    "desc": "The wielder's attacks deal damage over time to the target, and reduce the target's spell damage output.",
    "traits": [
     [
      "Damage per Second",
      "35"
     ],
     [
      "Spell Damage Reduction",
      "40%"
     ],
     [
      "Duration",
      "3"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Mask of Madness": {
  "type": "Accessories",
  "tier": null,
  "lore": "Once this mask is worn, its bearer becomes an uncontrollable aggressive force.",
  "stats": [
   [
    "15",
    "Damage"
   ],
   [
    "10",
    "Attack Speed"
   ]
  ],
  "cost": 1800,
  "abilities": [
   {
    "kind": "Active",
    "name": "Berserk",
    "target": "No Target",
    "desc": "The caster goes berserk, gaining movement, attack speed, and slow resistance, at the cost of armor and losing the ability to cast spells for a while.",
    "traits": [
     [
      "Move Speed Bonus",
      "6% (Ranged Heroes) / 12% (Melee Heroes)"
     ],
     [
      "Slow Resistance Bonus",
      "15% (Ranged Heroes) / 30% (Melee Heroes)"
     ],
     [
      "Attack Speed Bonus",
      "110"
     ],
     [
      "Armor Reduction",
      "7"
     ],
     [
      "Duration",
      "6"
     ],
     [
      "Slow Reistance",
      "30%"
     ]
    ],
    "cd": "16",
    "mana": "25"
   },
   {
    "kind": "Passive",
    "name": "Lifesteal",
    "target": "Passive",
    "desc": "The wielder's attacks steal their target's life, healing the wielder for a portion of physical attack damage dealt. Lifesteal is less effective when attacking creeps.",
    "traits": [
     [
      "Lifesteal",
      "22%"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Minotaur Horn": {
  "type": "Neutral Artifact",
  "tier": "4",
  "lore": "The trophy from a mighty beast ambushed and slain in the recesses of its own home.",
  "stats": [],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Lesser Avatar",
    "target": "No Target",
    "desc": "Applies a basic dispel. Grants magic resistance and immunity to pure and reflected damage. For the duration, any negative effect from enemy spells has no effect. When crafted with the Dormant Curio, the duration is increased by .",
    "traits": [
     [
      "Magic Resist Bonus",
      "60%"
     ],
     [
      "Duration",
      "3"
     ]
    ],
    "cd": "40",
    "mana": "0"
   }
  ]
 },
 "Mithril Hammer": {
  "type": "Equipment",
  "tier": null,
  "lore": "A hammer forged of pure mithril.",
  "stats": [
   [
    "24",
    "Damage"
   ]
  ],
  "cost": 1600,
  "abilities": []
 },
 "Mystic Staff": {
  "type": "Secret",
  "tier": null,
  "lore": "Enigmatic staff made of only the most expensive crystals.",
  "stats": [
   [
    "25",
    "Intelligence"
   ]
  ],
  "cost": 2800,
  "abilities": []
 },
 "Necronomicon 3": {
  "type": "Magical",
  "tier": null,
  "lore": "Considered the ultimate in necromancy and demonology, a powerful malefic force is locked within its pages.",
  "stats": [
   [
    "18",
    "Strength"
   ],
   [
    "25",
    "Intelligence"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Demonic Summoning",
    "target": "No Target",
    "desc": "Summons a Warrior and an Archer to temporarily fight for you.\n\nWarrior:\nBurns mana every hit, and deals magical damage to whoever kills it. Gains True Sight at level 3.\n\nArcher:\nHas a passive movement and attack speed aura. Gains Purge at level 3.",
    "traits": [
     [
      "Number of Warriors",
      "1"
     ],
     [
      "Number of Archers",
      "1"
     ],
     [
      "Duration",
      "60"
     ]
    ],
    "cd": "80",
    "mana": "150"
   }
  ]
 },
 "Null Talisman": {
  "type": "Accessories",
  "tier": null,
  "lore": "A small gemstone attached to several chains.",
  "stats": [
   [
    "2",
    "Strength"
   ],
   [
    "2",
    "Agility"
   ],
   [
    "5",
    "Intelligence"
   ],
   [
    "60",
    "Mana"
   ],
   [
    "1",
    "Mana Regeneration"
   ]
  ],
  "cost": 505,
  "abilities": []
 },
 "Ogre Axe": {
  "type": "Attributes",
  "tier": null,
  "lore": "You grow stronger just by holding it.",
  "stats": [
   [
    "10",
    "Strength"
   ]
  ],
  "cost": 1000,
  "abilities": []
 },
 "Paladin Sword": {
  "type": "Neutral",
  "tier": "3",
  "lore": "The sigil blade of the legendary Brother Yhols of Gausra, stripped from its scabbard on the day of his controversial excommunication.",
  "stats": [
   [
    "16",
    "Damage"
   ],
   [
    "16%",
    "Lifesteal"
   ],
   [
    "8%",
    "Spell Lifesteal"
   ],
   [
    "14%",
    "Health Regeneration Amplification"
   ],
   [
    "14%",
    "Heal Amplification"
   ],
   [
    "14%",
    "Lifesteal Amplification"
   ],
   [
    "14%",
    "Spell Lifesteal Amplification"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Greater Healing",
    "target": "Passive",
    "desc": "Amplifies the wearer's Regeneration, Healing, Lifesteal and Spell Lifesteal by 12%.",
    "traits": [
     [
      "Heal Amp",
      "12%"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Penta-Edged Sword": {
  "antique": true,
  "stats": [
   [
    "87",
    "Damage"
   ],
   [
    "7",
    "Armor"
   ],
   [
    "100",
    "Attack Range (Melee Only)"
   ]
  ],
  "abilities": [
   {
    "kind": "Passive",
    "name": "Maiming Strike",
    "target": "Passive",
    "cd": "5",
    "desc": "Empowers your next attack, causing it to be a critical strike dealing <b>185%</b> damage, and slowing the target by <b>40%</b> movement speed and <b>60</b> attack speed for <b>3</b> seconds."
   }
  ]
 },
 "Phase Boots": {
  "type": "Accessories",
  "tier": null,
  "lore": "Boots that allow the wearer to travel between the ether.",
  "stats": [
   [
    "15",
    "Damage"
   ],
   [
    "4",
    "Armor"
   ],
   [
    "55",
    "Movement Speed (Melee Only)"
   ],
   [
    "45",
    "Movement Speed (Ranged Only)"
   ]
  ],
  "cost": 1450,
  "abilities": [
   {
    "kind": "Active",
    "name": "Phase",
    "target": "No Target",
    "desc": "Increases the wielder's movement speed, and grants them phased movement for a while. Grants even more movement speed, and greatly improves the turn rate if the wielder is melee.",
    "traits": [
     [
      "Move Speed Bonus",
      "10%"
     ],
     [
      "Duration",
      "3"
     ]
    ],
    "cd": "8",
    "mana": "0"
   }
  ]
 },
 "Phylactery": {
  "type": "Magical",
  "tier": null,
  "lore": "An amulet overflowing with powerful magics.",
  "stats": [
   [
    "6",
    "Strength"
   ],
   [
    "6",
    "Agility"
   ],
   [
    "6",
    "Intelligence"
   ],
   [
    "5.5",
    "Health Regeneration"
   ],
   [
    "2.25",
    "Mana Regeneration"
   ]
  ],
  "cost": 2600,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Phylactery Empower Spell",
    "target": "Passive",
    "desc": "The next unit targeted ability the wielder casts deals additional magical damage in a separate instance, and debuffs the target, slowing their movement speed.",
    "traits": [
     [
      "Damage",
      "130"
     ],
     [
      "Move Speed Slow",
      "40%"
     ],
     [
      "Duration",
      "2"
     ]
    ],
    "cd": "8",
    "mana": null
   }
  ]
 },
 "Power Treads": {
  "type": "Accessories",
  "tier": null,
  "lore": "A pair of tough-skinned boots that change to meet the demands of the wearer.",
  "stats": [
   [
    "45",
    "Movement Speed (Ranged Only)"
   ],
   [
    "55",
    "Movement Speed (Melee Only)"
   ],
   [
    "25",
    "Attack Speed"
   ]
  ],
  "cost": 1400,
  "abilities": [
   {
    "kind": "Active",
    "name": "Switch Attribute",
    "target": "No Target",
    "desc": "Switches between granting , , and . Meepo Clones cannot cast this ability. However, the Clones instantly update their switched attribute whenever the Prime switches the item's attributes.",
    "traits": [
     [
      "Selected Attribute Bonus",
      "10"
     ]
    ],
    "cd": "0",
    "mana": null
   }
  ]
 },
 "Prince's Knife": {
  "antique": true,
  "stats": [
   [
    "200",
    "Health"
   ],
   [
    "18%",
    "Magic Resistance"
   ],
   [
    "5.5",
    "Health Regeneration"
   ],
   [
    "4.3",
    "Mana Regeneration"
   ],
   [
    "26",
    "Damage"
   ]
  ],
  "abilities": [
   {
    "kind": "Passive",
    "name": "Hex",
    "target": "Passive",
    "cd": "10",
    "desc": "Your next attack hexes its target for <b>1.5</b> seconds. If that attack strikes multiple enemies at once, from a spell or from multiple attacks, every enemy struck is hexed. Enemies that cannot be crowd controlled take <b>200</b> magical damage instead."
   },
   {
    "kind": "Passive",
    "name": "Mage Slayer",
    "target": "Passive",
    "desc": "Attacks burn enemies for <b>35</b> magical damage per second for <b>3</b> seconds."
   }
  ]
 },
 "Quickening Charm": {
  "type": "Neutral",
  "tier": "3",
  "lore": "An evergreen amulet of druidic origins.",
  "stats": [
   [
    "10",
    "Health Regeneration"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Cooldown Reduction",
    "target": "Passive",
    "desc": "Reduces the cooldown time of all spells and items.",
    "traits": [
     [
      "Cooldown Reduction",
      "10%"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Reaver": {
  "type": "Secret",
  "tier": null,
  "lore": "A massive axe capable of tearing whole mountains down.",
  "stats": [
   [
    "25",
    "Strength"
   ]
  ],
  "cost": 2800,
  "abilities": []
 },
 "Ring of Health": {
  "type": "Secret",
  "tier": null,
  "lore": "A shiny ring found beneath a fat halfling’s corpse.",
  "stats": [
   [
    "4.5",
    "Health Regeneration"
   ]
  ],
  "cost": 700,
  "abilities": []
 },
 "Sacred Relic": {
  "type": "Secret",
  "tier": null,
  "lore": "An ancient weapon that often turns the tides of war.",
  "stats": [
   [
    "55",
    "Damage"
   ]
  ],
  "cost": 3400,
  "abilities": []
 },
 "Sange": {
  "type": "Armaments",
  "tier": null,
  "lore": "Sange is an unusually accurate weapon, seeking weak points automatically.",
  "stats": [
   [
    "16",
    "Strength"
   ],
   [
    "16%",
    "Health Restoration Amplification"
   ],
   [
    "25%",
    "Slow Resistance"
   ]
  ],
  "cost": 2000,
  "abilities": []
 },
 "Solar Crest": {
  "type": "Armor",
  "tier": null,
  "lore": "A talisman forged to honor the daytime sky.",
  "stats": [
   [
    "7",
    "Armor"
   ],
   [
    "25",
    "Movement Speed"
   ],
   [
    "200",
    "Health"
   ],
   [
    "200",
    "Mana"
   ]
  ],
  "cost": 2575,
  "abilities": [
   {
    "kind": "Active",
    "name": "Shine",
    "target": "Unit",
    "desc": "Grants the target ally armor, movement speed, attack speed, and a physical damage barrier for a while. If cast on self, the armor, movement speed, and attack speed bonuses are significantly weaker.",
    "traits": [
     [
      "Barrier",
      "350"
     ],
     [
      "Armor Bonus",
      "5"
     ],
     [
      "Move Speed Bonus",
      "15%"
     ],
     [
      "Attack Speed Bonus",
      "60"
     ],
     [
      "Duration",
      "7"
     ]
    ],
    "cd": "16",
    "mana": "100"
   }
  ]
 },
 "Spell Prism": {
  "type": "Neutral",
  "tier": "4",
  "lore": "Even the slightest flaw in the components of a spell prism can result in the death of its user.",
  "stats": [
   [
    "5",
    "Strength"
   ],
   [
    "5",
    "Agility"
   ],
   [
    "5",
    "Intelligence"
   ],
   [
    "2",
    "Mana Regeneration"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Cooldown Reduction",
    "target": "Passive",
    "desc": "Reduces the cooldown time of all spells and items by 12%.",
    "traits": [
     [
      "Cooldown Reduction",
      "12%"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Talisman of Evasion": {
  "type": "Secret",
  "tier": null,
  "lore": "A necklace that allows you to anticipate enemy attacks.",
  "stats": [
   [
    "15%",
    "Evasion"
   ]
  ],
  "cost": 1300,
  "abilities": []
 },
 "Telescope": {
  "type": "Neutral Artifact",
  "tier": "4",
  "lore": "A handy tool that manages to make close what once was far.",
  "stats": [],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Prescient Aura",
    "target": "Aura",
    "desc": "Grants nearby allies a bonus to attack range and cast range. Also reduces the cooldown of the Scan ability significantly. When crafted with the Dormant Curio, the scan cooldown reduction is increased by .",
    "traits": [
     [
      "Radius",
      "1200"
     ],
     [
      "Ranged Attack Range Bonus",
      "125"
     ],
     [
      "Cast Range Bonus",
      "125"
     ],
     [
      "Aura Linger Duration",
      "0.5"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Timeless Relic": {
  "type": "Neutral",
  "tier": "4",
  "lore": "An unmarred discovery from the excavated ruins of an ancient wizard's academy.",
  "stats": [
   [
    "20%",
    "Debuff Duration"
   ],
   [
    "15%",
    "Spell Amplification"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Trickster Cloak": {
  "type": "Neutral",
  "tier": "4",
  "lore": "A fantastic garment immediately misplaced by its creator upon completion.",
  "stats": [
   [
    "17%",
    "Magic Resistance"
   ],
   [
    "17%",
    "Evasion"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Cloak",
    "target": "No Target",
    "desc": "Causes you to become invisible for 6 seconds.",
    "traits": [
     [
      "Fade Time",
      "0.2"
     ],
     [
      "Duration",
      "6"
     ]
    ],
    "cd": "25",
    "mana": null
   }
  ]
 },
 "Trident": {
  "type": "Neutral",
  "tier": "5",
  "lore": "",
  "stats": [
   [
    "30",
    "Damage"
   ],
   [
    "30",
    "Strength"
   ],
   [
    "30",
    "Agility"
   ],
   [
    "30",
    "Intelligence"
   ],
   [
    "30%",
    "Status Resistance"
   ],
   [
    "30",
    "Attack Speed"
   ],
   [
    "10%",
    "Movement Speed"
   ],
   [
    "30%",
    "Health Regeneration Amplification"
   ],
   [
    "30%",
    "Mana Regeneration Amplification"
   ],
   [
    "30%",
    "Lifesteal Amplification"
   ],
   [
    "30%",
    "Spell Lifesteal Amplification"
   ],
   [
    "30%",
    "Spell Amplification"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Ultimate Orb": {
  "type": "Secret",
  "tier": null,
  "lore": "A mystical orb containing the essence of life.",
  "stats": [
   [
    "15",
    "Strength"
   ],
   [
    "15",
    "Agility"
   ],
   [
    "15",
    "Intelligence"
   ]
  ],
  "cost": 2800,
  "abilities": []
 },
 "Vambrace": {
  "antique": true,
  "stats": [
   [
    "30",
    "Selected Attribute"
   ],
   [
    "20",
    "All Attributes"
   ]
  ],
  "abilities": [
   {
    "kind": "Active",
    "name": "Switch Attributes",
    "target": "No Target",
    "desc": "Activate to switch the active attribute between <span class=str>Strength</span>, <span class=agi>Agility</span>, and <span class=int>Intelligence</span>. Vambrace provides <b>+30</b> of the selected attribute and <b>+20</b> of the other two attributes."
   }
  ],
  "notes": [
   "<span class=str>Strength</span>: +350 Health and +6 Health Regeneration.",
   "<span class=agi>Agility</span>: +12 Armor and +40 Attack Speed.",
   "<span class=int>Intelligence</span>: +20% Max Mana and +6 Mana Regeneration."
  ]
 },
 "Vampire Fangs": {
  "type": "Neutral",
  "tier": "2",
  "lore": "",
  "stats": [
   [
    "15%",
    "Lifesteal"
   ],
   [
    "10%",
    "Spell Lifesteal"
   ],
   [
    "300",
    "Night Vision"
   ]
  ],
  "cost": null,
  "abilities": []
 },
 "Vanguard": {
  "type": "Armor",
  "tier": null,
  "lore": "A powerful shield that defends its wielder from even the most vicious of attacks.",
  "stats": [
   [
    "4.5",
    "Health Regeneration"
   ],
   [
    "250",
    "Health"
   ]
  ],
  "cost": 1700,
  "abilities": [
   {
    "kind": "Passive",
    "name": "Damage Block",
    "target": "Passive",
    "desc": "Grants the wielder a chance to block a fixed portion of physical attack damage. Ranged wielders block less damage with the same proc chance.",
    "traits": [
     [
      "Proc Chance",
      "60%"
     ],
     [
      "Blocked Damage",
      "50"
     ]
    ],
    "cd": null,
    "mana": null
   }
  ]
 },
 "Wand of the Brine": {
  "type": "Unreleased Neutral",
  "tier": null,
  "lore": "Were it not for this revered wand, there would have been no Conclave survivors at the Battle of Stonefish Gate.",
  "stats": [
   [
    "15%",
    "Heal Amplification"
   ]
  ],
  "cost": null,
  "abilities": [
   {
    "kind": "Active",
    "name": "Brinefoam",
    "target": "Unit",
    "desc": "Puts a friendly unit in a protective healing bubble, slowing them and healing them over time.",
    "traits": [
     [
      "Move Speed Slow",
      "50%"
     ],
     [
      "Damage Reduction",
      "50%"
     ],
     [
      "Heal Interval",
      "0.5"
     ],
     [
      "Heal per Interval",
      "40"
     ],
     [
      "Duration",
      "3"
     ]
    ],
    "cd": "35",
    "mana": "90"
   }
  ]
 },
 "Wind Lace": {
  "type": "Miscellaneous",
  "tier": null,
  "lore": "Hasten to battle on wind-touched heels.",
  "stats": [
   [
    "15",
    "Movement Speed"
   ]
  ],
  "cost": 225,
  "abilities": []
 },
 "Wraith Band": {
  "type": "Accessories",
  "tier": null,
  "lore": "A circlet with faint whispers echoing about it.",
  "stats": [
   [
    "2",
    "Strength"
   ],
   [
    "5",
    "Agility"
   ],
   [
    "2",
    "Intelligence"
   ],
   [
    "1.75",
    "Armor"
   ],
   [
    "10",
    "Attack Speed"
   ]
  ],
  "cost": 505,
  "abilities": []
 },
 "Yasha": {
  "type": "Armaments",
  "tier": null,
  "lore": "Yasha is regarded as the swiftest weapon ever created.",
  "stats": [
   [
    "16",
    "Agility"
   ],
   [
    "15",
    "Attack Speed"
   ],
   [
    "6%",
    "Movement Speed"
   ]
  ],
  "cost": 2000,
  "abilities": []
 },
 "Treads of Ermacor": {
  "antique": true,
  "stats": [
   [
    "70",
    "Movement Speed"
   ],
   [
    "30",
    "Attack Speed"
   ],
   [
    "12",
    "All Attributes"
   ],
   [
    "30",
    "Selected Attribute"
   ]
  ],
  "abilities": [
   {
    "kind": "Active",
    "name": "Switch Attribute",
    "target": "No Target",
    "desc": "Switches between <b>+30</b> Strength, <b>+30</b> Agility, or <b>+30</b> Intelligence. The other attributes receive <b>+12</b>."
   }
  ],
  "notes": [
   "Movement speed bonuses from multiple pairs of boots do not stack.",
   "<span class=str>Strength</span>: +275 Health and +5 Health Regeneration.",
   "<span class=agi>Agility</span>: +8 Armor and +40 Attack Speed.",
   "<span class=int>Intelligence</span>: +12% Max Mana and +5 Mana Regeneration."
  ]
 },
 "Slippers of the Abyss": {
  "antique": true,
  "stats": [
   [
    "65",
    "Movement Speed"
   ],
   [
    "50",
    "Damage (Melee)"
   ],
   [
    "25",
    "Damage (Ranged)"
   ],
   [
    "6",
    "Armor"
   ],
   [
    "25%",
    "Lifesteal"
   ],
   [
    "20%",
    "Evasion"
   ]
  ],
  "abilities": [
   {
    "kind": "Active",
    "name": "Aqueous Rush",
    "target": "No Target",
    "health": "150",
    "mana": "20",
    "cd": "8",
    "desc": "Phase through units and gain <b>30%</b> bonus movement speed, <b>110</b> attack speed and <b>30%</b> slow resistance for <b>4</b> seconds. Ranged heroes gain <b>15%</b> bonus movement speed and <b>15%</b> slow resistance instead."
   }
  ]
 },
 "Pelt of the Old Wolf": {
  "antique": true,
  "target": "Passive",
  "stats": [
   [
    "4",
    "Armor"
   ],
   [
    "25",
    "Movement Speed"
   ],
   [
    "16%",
    "Evasion"
   ]
  ],
  "abilities": []
 },
 "Watcher's Gaze": {
  "antique": true,
  "partial": true,
  "stats": [],
  "abilities": [
   {
    "kind": "Active",
    "name": "Petrify",
    "target": "No Target",
    "desc": "Petrifies enemies in a cone in front of you for <b>4</b> seconds."
   }
  ],
  "notes": [
   "Stats not known yet. Ability described by a Reddit comment; its name is a placeholder."
  ]
 }
};
