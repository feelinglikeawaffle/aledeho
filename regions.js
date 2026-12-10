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
  }
];
window.ALEDEHO_REGIONAL_RESOURCES = window.ALEDEHO_REGION_DEFS;
