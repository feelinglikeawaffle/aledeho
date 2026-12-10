// Aledeho resource registry — Region 1 baseline.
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
  }
];
