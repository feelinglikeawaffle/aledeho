// Aledeho resource registry — Regions 1 and 2.
window.ALEDEHO_RESOURCE_CATALOG = [
  {
    "id": "ferrite",
    "name": "Ferrite",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.72
    },
    "region": "region_1",
    "formula": "Fe"
  },
  {
    "id": "cuprite",
    "name": "Cuprite",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.66
    },
    "region": "region_1",
    "formula": "Cu₂O"
  },
  {
    "id": "carbonite",
    "name": "Carbonite",
    "state": "solid",
    "category": "Natural Mineral",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.7
    },
    "region": "region_1",
    "formula": "C"
  },
  {
    "id": "quartz",
    "name": "Quartz",
    "state": "solid",
    "category": "Natural Mineral",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.82
    },
    "region": "region_1",
    "formula": "SiO₂"
  },
  {
    "id": "sulfur",
    "name": "Sulfur",
    "state": "solid",
    "category": "Natural Mineral",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.62
    },
    "region": "region_1",
    "formula": "S"
  },
  {
    "id": "virellium",
    "name": "Virellium",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.48
    },
    "region": "region_1",
    "formula": "V"
  },
  {
    "id": "azurite",
    "name": "Azurite",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.42
    },
    "region": "region_1",
    "formula": "Cu₃(CO₃)₂(OH)₂"
  },
  {
    "id": "native_gold",
    "name": "Native Gold",
    "state": "solid",
    "category": "Natural Metal",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.3
    },
    "region": "region_1",
    "formula": "Au"
  },
  {
    "id": "coal",
    "name": "Coal",
    "state": "solid",
    "category": "Natural Fuel",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.52
    },
    "region": "region_1",
    "formula": "C"
  },
  {
    "id": "water",
    "name": "Water",
    "state": "liquid",
    "category": "Natural Liquid",
    "tier": 1,
    "source": {
      "type": "surface_water",
      "region": "region_1"
    },
    "region": "region_1",
    "formula": "H₂O"
  },
  {
    "id": "oil",
    "name": "Oil",
    "state": "liquid",
    "category": "Natural Liquid",
    "tier": 1,
    "source": {
      "type": "deposit",
      "region": "region_1",
      "extractionRate": 0.24
    },
    "region": "region_1",
    "formula": "Oil"
  },
  {
    "id": "iron_ingot",
    "name": "Iron Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 2,
    "recipe": {
      "machine": "basic_furnace",
      "inputs": [
        "ferrite"
      ],
      "outputs": [
        "iron_ingot"
      ]
    }
  },
  {
    "id": "copper_ingot",
    "name": "Copper Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 2,
    "recipe": {
      "machine": "basic_furnace",
      "inputs": [
        "cuprite"
      ],
      "outputs": [
        "copper_ingot"
      ]
    }
  },
  {
    "id": "gold_ingot",
    "name": "Gold Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "azurite",
        "native_gold"
      ],
      "outputs": [
        "gold_ingot"
      ],
      "displayInputs": [
        "Melted Azurite",
        "Native Gold"
      ]
    }
  },
  {
    "id": "virell_ingot",
    "name": "Virell Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 2,
    "recipe": {
      "machine": "basic_furnace",
      "inputs": [
        "virellium"
      ],
      "outputs": [
        "virell_ingot"
      ]
    }
  },
  {
    "id": "silicon",
    "name": "Silicon",
    "state": "solid",
    "category": "Processed Material",
    "tier": 2,
    "recipe": {
      "machine": "basic_furnace",
      "inputs": [
        "quartz"
      ],
      "outputs": [
        "silicon"
      ]
    }
  },
  {
    "id": "steel",
    "name": "Steel",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "iron_ingot",
        "carbonite"
      ],
      "outputs": [
        "steel"
      ],
      "displayInputs": [
        "Melted Iron Ingot",
        "Carbonite"
      ]
    }
  },
  {
    "id": "sulfuric_acid",
    "name": "Sulfuric Acid",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "sulfur",
        "carbonite"
      ],
      "outputs": [
        "sulfuric_acid"
      ],
      "displayInputs": [
        "Melted Sulfur",
        "Carbonite"
      ]
    }
  },
  {
    "id": "silicon_alloy",
    "name": "Silicon Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "silicon",
        "gold_ingot"
      ],
      "outputs": [
        "silicon_alloy"
      ],
      "displayInputs": [
        "Melted Silicon",
        "Gold Ingot"
      ]
    }
  },
  {
    "id": "copper_alloy",
    "name": "Copper Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "copper_ingot",
        "virell_ingot"
      ],
      "outputs": [
        "copper_alloy"
      ],
      "displayInputs": [
        "Melted Copper Ingot",
        "Virell Ingot"
      ]
    }
  },
  {
    "id": "thermite",
    "name": "Thermite",
    "state": "solid",
    "category": "Processed Material",
    "tier": 3,
    "recipe": {
      "machine": "basic_melter",
      "inputs": [
        "sulfuric_acid",
        "sulfur"
      ],
      "outputs": [
        "thermite"
      ],
      "displayInputs": [
        "Melted Sulfuric Acid",
        "Sulfur"
      ]
    }
  },
  {
    "id": "nytherium",
    "name": "Nytherium",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.56
    },
    "region": "region_2",
    "formula": "Ny"
  },
  {
    "id": "theryx",
    "name": "Theryx",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.5
    },
    "region": "region_2",
    "formula": "Th"
  },
  {
    "id": "seleron",
    "name": "Seleron",
    "state": "solid",
    "category": "Natural Mineral",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.44
    },
    "region": "region_2",
    "formula": "Se"
  },
  {
    "id": "aureth",
    "name": "Aureth",
    "state": "solid",
    "category": "Natural Metal",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.32
    },
    "region": "region_2",
    "formula": "Au"
  },
  {
    "id": "corvium",
    "name": "Corvium",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.38
    },
    "region": "region_2",
    "formula": "Co"
  },
  {
    "id": "lunaris",
    "name": "Lunaris",
    "state": "solid",
    "category": "Natural Crystal",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.28
    },
    "region": "region_2",
    "formula": "Lu"
  },
  {
    "id": "tyrane",
    "name": "Tyrane",
    "state": "solid",
    "category": "Natural Mineral",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.35
    },
    "region": "region_2",
    "formula": "Ty"
  },
  {
    "id": "heavy_oil",
    "name": "Heavy Oil",
    "state": "liquid",
    "category": "Natural Liquid",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.22
    },
    "region": "region_2",
    "formula": "Oil"
  },
  {
    "id": "hydrogen",
    "name": "Hydrogen",
    "state": "gas",
    "category": "Natural Light Gas",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.3
    },
    "region": "region_2",
    "formula": "H₂"
  },
  {
    "id": "radon",
    "name": "Radon",
    "state": "gas",
    "category": "Natural Heavy Gas",
    "tier": 4,
    "source": {
      "type": "deposit",
      "region": "region_2",
      "extractionRate": 0.12
    },
    "region": "region_2",
    "formula": "Rn"
  },
  {
    "id": "nytherite",
    "name": "Nytherite",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_furnace",
      "inputs": [
        "nytherium"
      ],
      "outputs": [
        "nytherite"
      ],
      "displayInputs": [
        "Melted Nytherium"
      ]
    }
  },
  {
    "id": "theryx_ingot",
    "name": "Theryx Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_furnace",
      "inputs": [
        "theryx"
      ],
      "outputs": [
        "theryx_ingot"
      ],
      "displayInputs": [
        "Melted Theryx"
      ]
    }
  },
  {
    "id": "corvium_ingot",
    "name": "Corvium Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_furnace",
      "inputs": [
        "corvium"
      ],
      "outputs": [
        "corvium_ingot"
      ],
      "displayInputs": [
        "Melted Corvium"
      ]
    }
  },
  {
    "id": "aureth_ingot",
    "name": "Aureth Ingot",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_furnace",
      "inputs": [
        "aureth"
      ],
      "outputs": [
        "aureth_ingot"
      ],
      "displayInputs": [
        "Melted Aureth"
      ]
    }
  },
  {
    "id": "selecrite",
    "name": "Selecrite",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "seleron",
        "silicon_alloy"
      ],
      "outputs": [
        "selecrite"
      ],
      "displayInputs": [
        "Melted Seleron",
        "Silicon Alloy"
      ]
    }
  },
  {
    "id": "lunar_token",
    "name": "Lunar Token",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "lunar_processor",
      "inputs": [
        "lunaris"
      ],
      "outputs": [
        "lunar_token"
      ]
    }
  },
  {
    "id": "therium_acid",
    "name": "Therium Acid",
    "state": "liquid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "sulfuric_acid",
        "theryx_ingot"
      ],
      "outputs": [
        "therium_acid"
      ],
      "displayInputs": [
        "Melted Sulfuric Acid",
        "Theryx Ingot"
      ]
    }
  },
  {
    "id": "selecrust",
    "name": "Selecrust",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "selecrite",
        "tyrane"
      ],
      "outputs": [
        "selecrust"
      ],
      "displayInputs": [
        "Melted Selecrite",
        "Tyrane"
      ]
    }
  },
  {
    "id": "nytherium_alloy",
    "name": "Nytherium Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "nytherite",
        "corvium_ingot"
      ],
      "outputs": [
        "nytherium_alloy"
      ],
      "displayInputs": [
        "Melted Nytherite",
        "Corvium Ingot"
      ]
    }
  },
  {
    "id": "magnetic_alloy",
    "name": "Magnetic Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "copper_alloy",
        "chrome"
      ],
      "outputs": [
        "magnetic_alloy"
      ],
      "displayInputs": [
        "Melted Copper Alloy",
        "Chrome"
      ]
    }
  },
  {
    "id": "chrome",
    "name": "Chrome",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "thermite",
        "steel"
      ],
      "outputs": [
        "chrome"
      ],
      "displayInputs": [
        "Melted Thermite",
        "Steel"
      ]
    }
  },
  {
    "id": "carbon_alloy",
    "name": "Carbon Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "carbonite",
        "aureth_ingot"
      ],
      "outputs": [
        "carbon_alloy"
      ],
      "displayInputs": [
        "Melted Carbonite",
        "Aureth Ingot"
      ]
    }
  },
  {
    "id": "hydron",
    "name": "Hydron",
    "state": "gas",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "hydrogen",
        "radon"
      ],
      "outputs": [
        "hydron"
      ],
      "displayInputs": [
        "Melted Hydrogen",
        "Radon"
      ]
    }
  },
  {
    "id": "one_bit_chip",
    "name": "1-bit Chip",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "hydron_melter",
      "inputs": [
        "copper_alloy",
        "copper_alloy",
        "copper_alloy",
        "chrome",
        "magnetic_alloy"
      ],
      "outputs": [
        "one_bit_chip"
      ],
      "displayInputs": [
        "Melted Copper Alloy",
        "Melted Copper Alloy",
        "Melted Copper Alloy",
        "Chrome",
        "Magnetic Alloy"
      ]
    }
  },
  {
    "id": "tyrite",
    "name": "Tyrite",
    "state": "solid",
    "category": "Processed Material",
    "tier": 5,
    "region": "region_2",
    "recipe": {
      "machine": "blast_melter",
      "inputs": [
        "gold_ingot",
        "tyrane"
      ],
      "outputs": [
        "tyrite"
      ],
      "displayInputs": [
        "Melted Gold Ingot",
        "Tyrane"
      ]
    }
  },
  {
    "id": "magma",
    "name": "Magma",
    "state": "liquid",
    "category": "Natural Liquid",
    "tier": 6,
    "source": {
      "type": "continuous_liquid",
      "region": "region_3",
      "extractionRate": 1.45
    },
    "region": "region_3",
    "formula": "MgO"
  },
  {
    "id": "obsidian",
    "name": "Obsidian",
    "state": "solid",
    "category": "Processed Material",
    "tier": 6,
    "region": "region_3",
    "recipe": {
      "machine": "obsidian_furnace",
      "inputs": [
        "magma"
      ],
      "outputs": [
        "obsidian"
      ],
      "displayInputs": [
        "Magma"
      ]
    },
    "formula": "SiO₂"
  },
  {
    "id": "obsidian_alloy",
    "name": "Obsidian Alloy",
    "state": "solid",
    "category": "Processed Material",
    "tier": 6,
    "region": "region_3",
    "recipe": {
      "machine": "obsidian_foundry",
      "inputs": [
        "obsidian",
        "hydron"
      ],
      "outputs": [
        "obsidian_alloy"
      ],
      "displayInputs": [
        "Obsidian",
        "Hydron"
      ]
    },
    "formula": "Ob–H"
  },
  {
    "id": "ferric_shale",
    "name": "Ferric Shale",
    "state": "solid",
    "category": "Natural Ore",
    "tier": 7,
    "source": {
      "type": "deposit",
      "region": "region_4",
      "extractionRate": 0.48
    },
    "region": "region_4",
    "formula": "Fe–Si"
  },
  {
    "id": "basaltite",
    "name": "Basaltite",
    "state": "solid",
    "category": "Natural Stone",
    "tier": 7,
    "source": {
      "type": "deposit",
      "region": "region_4",
      "extractionRate": 0.36
    },
    "region": "region_4",
    "formula": "Ba"
  },
  {
    "id": "geode_crystal",
    "name": "Geode Crystal",
    "state": "solid",
    "category": "Natural Crystal",
    "tier": 7,
    "source": {
      "type": "deposit",
      "region": "region_4",
      "extractionRate": 0.22
    },
    "region": "region_4",
    "formula": "SiO₂"
  },
  {
    "id": "brine",
    "name": "Mineral Brine",
    "state": "liquid",
    "category": "Natural Liquid",
    "tier": 7,
    "source": {
      "type": "deposit",
      "region": "region_4",
      "extractionRate": 0.3
    },
    "region": "region_4",
    "formula": "NaCl"
  },
  {
    "id": "shale_coke",
    "name": "Shale Coke",
    "state": "solid",
    "category": "Processed Material",
    "tier": 7,
    "region": "region_4",
    "recipe": {
      "machine": "wasteland_kiln",
      "inputs": [
        "ferric_shale"
      ],
      "outputs": [
        "shale_coke"
      ]
    },
    "formula": "C–Fe"
  },
  {
    "id": "basalt_plate",
    "name": "Basalt Plate",
    "state": "solid",
    "category": "Processed Material",
    "tier": 7,
    "region": "region_4",
    "recipe": {
      "machine": "basalt_press",
      "inputs": [
        "basaltite",
        "shale_coke"
      ],
      "outputs": [
        "basalt_plate"
      ]
    },
    "formula": "Ba–C"
  },
  {
    "id": "geode_lens",
    "name": "Geode Lens",
    "state": "solid",
    "category": "Processed Material",
    "tier": 7,
    "region": "region_4",
    "recipe": {
      "machine": "geode_resonator",
      "inputs": [
        "geode_crystal",
        "obsidian"
      ],
      "outputs": [
        "geode_lens"
      ]
    },
    "formula": "SiO₂–Ob"
  },
  {
    "id": "wasteland_composite",
    "name": "Wasteland Composite",
    "state": "solid",
    "category": "Processed Material",
    "tier": 7,
    "region": "region_4",
    "recipe": {
      "machine": "wasteland_foundry",
      "inputs": [
        "basalt_plate",
        "geode_lens"
      ],
      "outputs": [
        "wasteland_composite"
      ]
    },
    "formula": "Ba–Si–Ob"
  }
];
