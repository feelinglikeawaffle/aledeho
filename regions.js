// Aledeho continuous-world biome registry.
window.ALEDEHO_REGION_DEFS = [
  {
    "id": "region_1",
    "name": "Region 1",
    "biome": "Starting Biome",
    "desc": "The starting biome around the factory spawn. Natural deposits and surface water generate procedurally across one continuous world.",
    "bonus": "Starting biome · no regional modifiers",
    "multiplier": 1,
    "resources": [
      [
        "ferrite",
        "Ferrite"
      ],
      [
        "cuprite",
        "Cuprite"
      ],
      [
        "carbonite",
        "Carbonite"
      ],
      [
        "quartz",
        "Quartz"
      ],
      [
        "sulfur",
        "Sulfur"
      ],
      [
        "virellium",
        "Virellium"
      ],
      [
        "azurite",
        "Azurite"
      ],
      [
        "native_gold",
        "Native Gold"
      ],
      [
        "coal",
        "Coal"
      ],
      [
        "oil",
        "Oil"
      ]
    ],
    "naturalResources": [
      "ferrite",
      "cuprite",
      "carbonite",
      "quartz",
      "sulfur",
      "virellium",
      "azurite",
      "native_gold",
      "coal",
      "water",
      "oil"
    ],
    "worldDistance": 0
  },
  {
    "id": "region_2",
    "name": "Region 2",
    "biome": "Lunar Expanse",
    "desc": "A distant biome beyond the Region 1 frontier, rich in Nytherium, Theryx, Seleron, Aureth, Corvium, Lunaris, Tyrane, heavy oil, and natural gases.",
    "bonus": "Region 2 · advanced deposits and gases",
    "multiplier": 1.12,
    "resources": [
      [
        "nytherium",
        "Nytherium"
      ],
      [
        "theryx",
        "Theryx"
      ],
      [
        "seleron",
        "Seleron"
      ],
      [
        "aureth",
        "Aureth"
      ],
      [
        "corvium",
        "Corvium"
      ],
      [
        "lunaris",
        "Lunaris"
      ],
      [
        "tyrane",
        "Tyrane"
      ]
    ],
    "naturalResources": [
      "nytherium",
      "theryx",
      "seleron",
      "aureth",
      "corvium",
      "lunaris",
      "tyrane",
      "heavy_oil",
      "hydrogen",
      "radon"
    ],
    "worldDistance": 8
  },
  {
    "id": "region_3",
    "name": "Region 3",
    "biome": "The Magma Sea",
    "desc": "A sheer basalt escarpment opens onto a single immense lava basin. The entire floor is a continuous Magma Sea: pumps can stand directly on it, while every other machine needs a constructed Lava Platform.",
    "bonus": "Region 3 · continuous magma field · extreme heat slows solid-resource wires",
    "multiplier": 1.22,
    "resources": [],
    "naturalResources": [
      "magma"
    ],
    "worldDistance": 16
  }  ,
  {
    "id": "region_4",
    "name": "Region 4",
    "biome": "The Shattered Wastes",
    "desc": "A vast, wind-scoured badland of fractured basalt shelves, iron-rich shale fields, exposed geodes, and deep mineral brine pockets. Heavy industry and freight trains thrive here.",
    "bonus": "Region 4 · rare crystals · dense structural minerals · Level 40",
    "multiplier": 1.34,
    "resources": [
      ["ferric_shale", "Ferric Shale"],
      ["basaltite", "Basaltite"],
      ["geode_crystal", "Geode Crystal"]
    ],
    "naturalResources": ["ferric_shale", "basaltite", "geode_crystal", "brine"],
    "worldDistance": 24
  }
];
window.ALEDEHO_REGIONAL_RESOURCES = window.ALEDEHO_REGION_DEFS;
