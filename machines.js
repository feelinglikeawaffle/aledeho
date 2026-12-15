// Aledeho machine and connection catalogue — Regions 1–4.
(()=>{
const machines=[
  {
    "id": "basic_extractor",
    "name": "Basic Extractor",
    "price": "$",
    "tier": 1,
    "complexity": 1,
    "category": "Extraction",
    "desc": "Mines natural solid deposits slowly. Requires no power.",
    "ins": [],
    "outs": [
      "any"
    ],
    "power": 0,
    "kind": "producer",
    "rate": 0.32,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "ferrite": 20
    }
  },
  {
    "id": "basic_generator",
    "name": "Basic Generator",
    "price": "$",
    "tier": 1,
    "complexity": 2,
    "category": "Power",
    "desc": "Burns coal to generate 10 Power.",
    "ins": [
      "coal"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "generation": 10,
    "fuelInputs": {
      "coal": 1
    },
    "fuelDuration": 40,
    "buildCost": {
      "iron_ingot": 10,
      "carbonite": 70
    }
  },
  {
    "id": "basic_furnace",
    "name": "Basic Furnace",
    "price": "$",
    "tier": 1,
    "complexity": 3,
    "category": "Smelting",
    "desc": "Uses 4 Power to smelt Ferrite, Cuprite, Virellium, or Quartz into their listed ingots and materials.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 4,
    "kind": "process",
    "rate": 0.48,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "recipes": [
      {
        "inputs": [
          "ferrite"
        ],
        "outputs": [
          "iron_ingot"
        ]
      },
      {
        "inputs": [
          "cuprite"
        ],
        "outputs": [
          "copper_ingot"
        ]
      },
      {
        "inputs": [
          "virellium"
        ],
        "outputs": [
          "virell_ingot"
        ]
      },
      {
        "inputs": [
          "quartz"
        ],
        "outputs": [
          "silicon"
        ]
      }
    ],
    "buildCost": {
      "cuprite": 50,
      "ferrite": 65
    }
  },
  {
    "id": "basic_pump",
    "name": "Basic Pump",
    "price": "$$",
    "tier": 1,
    "complexity": 4,
    "category": "Extraction",
    "desc": "Slowly pumps natural liquids such as water and oil into pipes. Uses 6 Power.",
    "ins": [],
    "outs": [
      "water",
      "oil"
    ],
    "power": 6,
    "kind": "producer",
    "rate": 0.2,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "copper_ingot": 15,
      "iron_ingot": 20
    }
  },
  {
    "id": "basic_crusher",
    "name": "Basic Crusher",
    "price": "$$$",
    "tier": 1,
    "complexity": 5,
    "category": "Processing",
    "desc": "Very slowly crushes one resource into two of the same resource. Uses 20 Power.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 20,
    "kind": "process",
    "rate": 0.055,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "processMode": "duplicate",
    "buildCost": {
      "virell_ingot": 125,
      "quartz": 150
    }
  },
  {
    "id": "splitter",
    "name": "Splitter",
    "price": "$",
    "tier": 1,
    "complexity": 6,
    "category": "Logistics",
    "desc": "Equally distributes one input across three outputs. Works with wires, pipes, and cables.",
    "ins": [
      "any"
    ],
    "outs": [
      "any",
      "any",
      "any"
    ],
    "power": 0,
    "kind": "split",
    "rate": 1,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "cuprite": 20
    }
  },
  {
    "id": "merger",
    "name": "Merger",
    "price": "$",
    "tier": 1,
    "complexity": 7,
    "category": "Logistics",
    "desc": "Equally merges up to three inputs into one output. Works with wires, pipes, and cables.",
    "ins": [
      "any",
      "any",
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 0,
    "kind": "merger",
    "rate": 1,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "ferrite": 20
    }
  },
  {
    "id": "basic_melter",
    "name": "Basic Melter",
    "price": "$$",
    "tier": 1,
    "complexity": 9,
    "category": "Processing",
    "desc": "Uses 5 Power. Combines two inputs when a listed recipe exists; otherwise inputs pass through unchanged.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 5,
    "kind": "process",
    "rate": 0.3,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "recipes": [
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
    ],
    "passThroughUnknown": true,
    "buildCost": {
      "iron_ingot": 35,
      "carbonite": 40
    }
  },
  {
    "id": "refined_extractor",
    "name": "Refined Extractor",
    "price": "$$",
    "tier": 2,
    "complexity": 2,
    "category": "Extraction",
    "desc": "A little faster extractor. Uses 3 Power.",
    "ins": [],
    "outs": [
      "any"
    ],
    "power": 3,
    "kind": "producer",
    "rate": 0.58,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "azurite": 30,
      "iron_ingot": 20,
      "carbonite": 50
    }
  },
  {
    "id": "double_furnace",
    "name": "Double Furnace",
    "price": "$$",
    "tier": 2,
    "complexity": 3,
    "category": "Smelting",
    "desc": "Two inputs and two outputs; smelts at twice the speed of the Basic Furnace. Uses 8 Power.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any",
      "any"
    ],
    "power": 8,
    "kind": "process",
    "rate": 0.96,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "recipes": [
      {
        "inputs": [
          "ferrite"
        ],
        "outputs": [
          "iron_ingot"
        ]
      },
      {
        "inputs": [
          "cuprite"
        ],
        "outputs": [
          "copper_ingot"
        ]
      },
      {
        "inputs": [
          "virellium"
        ],
        "outputs": [
          "virell_ingot"
        ]
      },
      {
        "inputs": [
          "quartz"
        ],
        "outputs": [
          "silicon"
        ]
      }
    ],
    "buildCost": {
      "silicon": 25,
      "sulfur": 10,
      "iron_ingot": 120
    }
  },
  {
    "id": "refined_generator",
    "name": "Refined Generator",
    "price": "$$",
    "tier": 2,
    "complexity": 4,
    "category": "Power",
    "desc": "Uses coal and water to generate 50 Power.",
    "ins": [
      "coal",
      "water"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "generation": 50,
    "fuelInputs": {
      "coal": 1,
      "water": 1
    },
    "fuelDuration": 40,
    "buildCost": {
      "gold_ingot": 30,
      "copper_alloy": 8
    }
  },
  {
    "id": "refined_crusher",
    "name": "Refined Crusher",
    "price": "$$$$",
    "tier": 2,
    "complexity": 5,
    "category": "Processing",
    "desc": "Crushes one resource into two at a faster rate than the Basic Crusher. Uses 60 Power.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 60,
    "kind": "process",
    "rate": 0.12,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "processMode": "duplicate",
    "buildCost": {
      "virell_ingot": 125,
      "steel": 25,
      "carbonite": 320
    }
  },
  {
    "id": "silver_cable",
    "name": "Silver Cable",
    "price": "$",
    "tier": 1,
    "complexity": 8,
    "category": "Connection Upgrade",
    "desc": "Improved power cable with a capacity of 100. No power required.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "connectionKind": "power_silver",
    "capacity": 100,
    "buildCost": {
      "copper_ingot": 5,
      "virell_ingot": 10
    }
  },
  {
    "id": "advanced_extractor",
    "name": "Advanced Extractor",
    "price": "$$$",
    "tier": 3,
    "complexity": 1,
    "category": "Extraction",
    "desc": "A faster extractor. Uses 10 Power.",
    "ins": [],
    "outs": [
      "any"
    ],
    "power": 10,
    "kind": "producer",
    "rate": 0.9,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "steel": 30,
      "gold_ingot": 40,
      "silicon": 20
    }
  },
  {
    "id": "advanced_generator",
    "name": "Advanced Generator",
    "price": "$$$$",
    "tier": 3,
    "complexity": 2,
    "category": "Power",
    "desc": "Uses more coal and water, plus oil, to generate 150 Power.",
    "ins": [
      "coal",
      "water",
      "oil"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "generation": 150,
    "fuelInputs": {
      "coal": 2,
      "water": 2,
      "oil": 1
    },
    "fuelDuration": 40,
    "buildCost": {
      "thermite": 25,
      "carbonite": 250,
      "silicon_alloy": 15
    }
  },
  {
    "id": "advanced_wire",
    "name": "Advanced Wire",
    "price": "$$",
    "tier": 3,
    "complexity": 3,
    "category": "Connection Upgrade",
    "desc": "Can transport a lot more solid resources at faster speeds.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "connectionKind": "material_advanced",
    "capacityLabel": "High",
    "buildCost": {
      "iron_ingot": 10,
      "gold_ingot": 5
    }
  },
  {
    "id": "advanced_pump",
    "name": "Advanced Pump",
    "price": "$$$",
    "tier": 3,
    "complexity": 4,
    "category": "Extraction",
    "desc": "Pumps natural liquids such as water and oil faster. Uses 30 Power.",
    "ins": [],
    "outs": [
      "water",
      "oil"
    ],
    "power": 30,
    "kind": "producer",
    "rate": 0.62,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "buildCost": {
      "copper_alloy": 35,
      "steel": 15,
      "sulfuric_acid": 60
    }
  },
  {
    "id": "advanced_crusher",
    "name": "Advanced Crusher",
    "price": "$$$$$",
    "tier": 3,
    "complexity": 5,
    "category": "Processing",
    "desc": "Crushes one resource into two at a faster rate than the Refined Crusher. Uses 200 Power.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 200,
    "kind": "process",
    "rate": 0.2,
    "shape": "circle(50%)",
    "shapeColor": "#8796ad",
    "processMode": "duplicate",
    "buildCost": {
      "thermite": 150,
      "silicon_alloy": 90,
      "copper_alloy": 120
    }
  },
  {
    "id": "advanced_pipe",
    "name": "Advanced Pipe",
    "price": "$$",
    "tier": 3,
    "complexity": 6,
    "category": "Connection Upgrade",
    "desc": "Moves liquids and gases faster with more capacity.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,100% 50%,50% 100%,0% 50%)",
    "shapeColor": "#8796ad",
    "connectionKind": "pipe_advanced",
    "capacityLabel": "High",
    "buildCost": {
      "gold_ingot": 20,
      "virell_ingot": 5
    }
  },
  {
    "id": "advanced_melter",
    "name": "Advanced Melter",
    "price": "$$$",
    "tier": 3,
    "complexity": 7,
    "category": "Processing",
    "desc": "A much faster Basic Melter. Uses 15 Power.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 15,
    "kind": "process",
    "rate": 0.9,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#8796ad",
    "recipes": [
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
      },
      {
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
    ],
    "passThroughUnknown": true,
    "buildCost": {
      "steel": 25,
      "gold_ingot": 40
    }
  },
  {
    "id": "lunar_processor",
    "name": "Lunar Processor",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Processing",
    "desc": "Processes Lunaris into Lunar Tokens at a 1:1 rate. Uses 80 Power.",
    "ins": [
      "lunaris"
    ],
    "outs": [
      "lunar_token"
    ],
    "power": 80,
    "kind": "process",
    "rate": 1,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "steel": 250,
      "lunaris": 100
    },
    "recipes": [
      {
        "inputs": [
          "lunaris"
        ],
        "outputs": [
          "lunar_token"
        ]
      }
    ],
    "region": "region_2"
  },
  {
    "id": "light_gas_extractor",
    "name": "Light Gas Extractor",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Extraction",
    "desc": "Extracts Hydrogen from Region 2 light-gas deposits. Uses 100 Power.",
    "ins": [],
    "outs": [
      "hydrogen"
    ],
    "power": 100,
    "kind": "producer",
    "rate": 0.65,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "gold_ingot": 50,
      "nytherite": 35
    },
    "siteResource": "hydrogen",
    "region": "region_2"
  },
  {
    "id": "hydrogen_generator",
    "name": "Hydrogen Generator",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Power",
    "desc": "Consumes large batches of Hydrogen to generate 2,000 Power.",
    "ins": [
      "hydrogen"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "copper_alloy": 90,
      "corvium_ingot": 75
    },
    "generation": 2000,
    "fuelInputs": {
      "hydrogen": 25
    },
    "fuelDuration": 60,
    "region": "region_2"
  },
  {
    "id": "basic_turbine",
    "name": "Basic Turbine",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Power",
    "desc": "Place beside a water source to continuously generate 300 Power without fuel.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "lunar_token": 50,
      "selecrust": 15,
      "magnetic_alloy": 10
    },
    "generation": 300,
    "requiresWaterSite": true,
    "region": "region_2"
  },
  {
    "id": "light_quarry",
    "name": "Light Quarry",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Extraction",
    "desc": "A faster extractor for Region 2 deposits. Uses 150 Power.",
    "ins": [],
    "outs": [
      "any"
    ],
    "power": 150,
    "kind": "producer",
    "rate": 1.05,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "theryx_ingot": 55,
      "nytherium_alloy": 5
    },
    "regionRequired": "region_2",
    "region": "region_2"
  },
  {
    "id": "blast_furnace",
    "name": "Blast Furnace",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Smelting",
    "desc": "A high-speed smelter with two material inputs and two outputs. Uses 200 Power.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any",
      "any"
    ],
    "power": 200,
    "kind": "process",
    "rate": 1.65,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "thermite": 4,
      "carbon_alloy": 25
    },
    "recipes": [
      {
        "inputs": [
          "nytherium"
        ],
        "outputs": [
          "nytherite"
        ]
      },
      {
        "inputs": [
          "theryx"
        ],
        "outputs": [
          "theryx_ingot"
        ]
      },
      {
        "inputs": [
          "corvium"
        ],
        "outputs": [
          "corvium_ingot"
        ]
      },
      {
        "inputs": [
          "aureth"
        ],
        "outputs": [
          "aureth_ingot"
        ]
      }
    ],
    "region": "region_2"
  },
  {
    "id": "industrial_crusher",
    "name": "Industrial Crusher",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Processing",
    "desc": "A fast crusher that can process Region 2 materials. Uses 1,500 Power.",
    "ins": [
      "any"
    ],
    "outs": [
      "any",
      "any"
    ],
    "power": 1500,
    "kind": "process",
    "rate": 0.5,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "therium_acid": 35,
      "chrome": 85,
      "selecrust": 80
    },
    "processMode": "duplicate",
    "regionRequired": "region_2",
    "region": "region_2"
  },
  {
    "id": "aureth_cable",
    "name": "Aureth Cable",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Connection Upgrade",
    "desc": "Power cable with maximum capacity 10,000 Power.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "aureth_ingot": 10
    },
    "region": "region_2"
  },
  {
    "id": "aureth_wire",
    "name": "Aureth Wire",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Connection Upgrade",
    "desc": "Faster solid-resource wire.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "aureth_ingot": 5
    },
    "region": "region_2"
  },
  {
    "id": "aureth_pipe",
    "name": "Aureth Pipe",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Connection Upgrade",
    "desc": "Moves liquids and gases faster with greater capacity.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "aureth_ingot": 10
    },
    "region": "region_2"
  },
  {
    "id": "heavy_pump",
    "name": "Heavy Pump",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Extraction",
    "desc": "A faster pump that can extract heavy oil. Earlier pumps cannot pump oil. Uses 230 Power.",
    "ins": [],
    "outs": [
      "heavy_oil"
    ],
    "power": 230,
    "kind": "producer",
    "rate": 0.85,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "tyrite": 125,
      "magnetic_alloy": 20,
      "silicon_alloy": 85
    },
    "siteResource": "heavy_oil",
    "region": "region_2"
  },
  {
    "id": "enhanced_generator",
    "name": "Enhanced Generator",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Power",
    "desc": "Consumes coal, water, and oil to generate 600 Power.",
    "ins": [
      "coal",
      "water",
      "oil"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "corvium_ingot": 45,
      "chrome": 10,
      "magnetic_alloy": 70
    },
    "generation": 600,
    "fuelInputs": {
      "coal": 4,
      "water": 2,
      "oil": 2
    },
    "fuelDuration": 60,
    "region": "region_2"
  },
  {
    "id": "heavy_quarry",
    "name": "Heavy Quarry",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Extraction",
    "desc": "A faster quarry with two material outputs. Uses 400 Power.",
    "ins": [],
    "outs": [
      "any",
      "any"
    ],
    "power": 400,
    "kind": "producer",
    "rate": 1.45,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "lunar_token": 60,
      "nytherium_alloy": 100,
      "tyrane": 85
    },
    "regionRequired": "region_2",
    "doubleOutput": true,
    "region": "region_2"
  },
  {
    "id": "trade_terminal",
    "name": "Trade Terminal",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Economy",
    "desc": "Converts deposited resources into TNAS coins for future region purchases.",
    "ins": [
      "any"
    ],
    "outs": [],
    "power": 0,
    "kind": "trade",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "lunar_token": 5000
    },
    "currency": "TNAS",
    "region": "region_2"
  },
  {
    "id": "train_station_io",
    "name": "Train Station I/O",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Logistics",
    "desc": "Transfers resources between connected stations. Supports every resource type. Uses 1,000 Power.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 1000,
    "kind": "transfer",
    "rate": 1,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "corvium_ingot": 60,
      "nytherite": 150
    },
    "trainStation": true,
    "region": "region_2"
  },
  {
    "id": "train_rails",
    "name": "Train Rails",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Logistics",
    "desc": "Rail connection for Train Station I/O transport.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "carbon_alloy": 5
    },
    "region": "region_2"
  },
  {
    "id": "heavy_gas_extractor",
    "name": "Heavy Gas Extractor",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Extraction",
    "desc": "Extracts light and heavy gases faster. Uses 300 Power.",
    "ins": [],
    "outs": [
      "hydrogen",
      "radon"
    ],
    "power": 300,
    "kind": "producer",
    "rate": 1.05,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "tyrite": 50,
      "magnetic_alloy": 65,
      "therium_acid": 35
    },
    "siteResources": [
      "hydrogen",
      "radon"
    ],
    "region": "region_2"
  },
  {
    "id": "radon_plant",
    "name": "Radon Plant",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Power",
    "desc": "Consumes water and Radon to generate 6,000 Power.",
    "ins": [
      "water",
      "radon"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "radon": 50,
      "hydrogen": 200,
      "carbon_alloy": 50
    },
    "generation": 6000,
    "fuelInputs": {
      "water": 10,
      "radon": 2
    },
    "fuelDuration": 60,
    "region": "region_2"
  },
  {
    "id": "basic_radar",
    "name": "Basic Radar",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Research",
    "desc": "Passively generates research. Its 100 Power draw can be increased later to accelerate research.",
    "ins": [],
    "outs": [],
    "power": 100,
    "kind": "radar",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "lunar_token": 500
    },
    "region": "region_2"
  },
  {
    "id": "blast_melter",
    "name": "Blast Melter",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Processing",
    "desc": "A faster melter for advanced Region 2 compounds. Uses 300 Power.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 300,
    "kind": "process",
    "rate": 1.55,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "thermite": 200,
      "chrome": 55,
      "aureth_ingot": 80
    },
    "recipes": [
      {
        "inputs": [
          "seleron",
          "silicon_alloy"
        ],
        "outputs": [
          "selecrite"
        ]
      },
      {
        "inputs": [
          "sulfuric_acid",
          "theryx_ingot"
        ],
        "outputs": [
          "therium_acid"
        ]
      },
      {
        "inputs": [
          "selecrite",
          "tyrane"
        ],
        "outputs": [
          "selecrust"
        ]
      },
      {
        "inputs": [
          "nytherite",
          "corvium_ingot"
        ],
        "outputs": [
          "nytherium_alloy"
        ]
      },
      {
        "inputs": [
          "copper_alloy",
          "chrome"
        ],
        "outputs": [
          "magnetic_alloy"
        ]
      },
      {
        "inputs": [
          "thermite",
          "steel"
        ],
        "outputs": [
          "chrome"
        ]
      },
      {
        "inputs": [
          "carbonite",
          "aureth_ingot"
        ],
        "outputs": [
          "carbon_alloy"
        ]
      },
      {
        "inputs": [
          "gold_ingot",
          "tyrane"
        ],
        "outputs": [
          "tyrite"
        ]
      },
      {
        "inputs": [
          "hydrogen",
          "radon"
        ],
        "outputs": [
          "hydron"
        ]
      }
    ],
    "region": "region_2"
  },
  {
    "id": "hydron_melter",
    "name": "Hydron Melter",
    "price": "$$$$",
    "tier": 3,
    "complexity": 9,
    "category": "Processing",
    "desc": "A fast three-input melter that creates advanced compounds. Requires Hydron fuel and power.",
    "ins": [
      "any",
      "any",
      "any",
      "hydron"
    ],
    "outs": [
      "any"
    ],
    "power": 1500,
    "kind": "process",
    "rate": 2.1,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b9db0",
    "buildCost": {
      "hydron": 100,
      "thermite": 500,
      "corvium_ingot": 250
    },
    "fuelInputs": {
      "hydron": 1
    },
    "fuelDuration": 80,
    "recipes": [
      {
        "inputs": [
          "copper_alloy",
          "copper_alloy",
          "copper_alloy",
          "chrome",
          "magnetic_alloy"
        ],
        "outputs": [
          "one_bit_chip"
        ]
      }
    ],
    "region": "region_2"
  },
  {
    "id": "lava_platform",
    "name": "Lava Platform",
    "price": "$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Infrastructure",
    "desc": "A heat-shielded foundation built over the Magma Sea. Supports industrial modules above the lava.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "platform",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#68747d",
    "buildCost": {
      "nytherium_alloy": 50,
      "selecrust": 30,
      "magnetic_alloy": 20
    },
    "region": "region_3"
  },
  {
    "id": "magma_pump",
    "name": "Magma Pump",
    "price": "$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Extraction",
    "desc": "Sits directly on the continuous Magma Sea and pumps liquid magma into the factory. The only machine that can operate directly on exposed lava.",
    "ins": [],
    "outs": [
      "magma"
    ],
    "power": 1800,
    "kind": "producer",
    "rate": 0.62,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#ef6b32",
    "siteResource": "magma",
    "buildCost": {
      "nytherium_alloy": 45,
      "tyrite": 30,
      "hydron": 25
    },
    "region": "region_3"
  },
  {
    "id": "obsidian_furnace",
    "name": "Obsidian Furnace",
    "price": "$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Smelting",
    "desc": "Cools and fuses pumped Magma into solid Obsidian. Uses 2,500 Power.",
    "ins": [
      "magma"
    ],
    "outs": [
      "obsidian"
    ],
    "power": 2500,
    "kind": "process",
    "rate": 0.72,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#6e6674",
    "recipes": [
      {
        "inputs": [
          "magma"
        ],
        "outputs": [
          "obsidian"
        ]
      }
    ],
    "buildCost": {
      "hydron": 40,
      "chrome": 35,
      "carbon_alloy": 50
    },
    "region": "region_3"
  },
  {
    "id": "obsidian_foundry",
    "name": "Obsidian Alloy Foundry",
    "price": "$$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Processing",
    "desc": "Fuses Obsidian with Hydron into heat-resistant Obsidian Alloy. Uses 4,500 Power.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 4500,
    "kind": "process",
    "rate": 0.55,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#77717d",
    "recipes": [
      {
        "inputs": [
          "obsidian",
          "hydron"
        ],
        "outputs": [
          "obsidian_alloy"
        ]
      }
    ],
    "buildCost": {
      "obsidian": 50,
      "hydron": 60,
      "chrome": 35
    },
    "region": "region_3"
  },
  {
    "id": "magma_generator",
    "name": "Magma Generator",
    "price": "$$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Power",
    "desc": "Consumes Magma and Hydron to produce 12,000 Power. Requires a Lava Platform.",
    "ins": [
      "magma",
      "hydron"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "circle(50%)",
    "shapeColor": "#f06b35",
    "generation": 12000,
    "fuelInputs": {
      "magma": 2,
      "hydron": 1
    },
    "fuelDuration": 80,
    "buildCost": {
      "obsidian": 100,
      "obsidian_alloy": 25
    },
    "region": "region_3"
  },
  {
    "id": "magma_train_station",
    "name": "Magma Rail Station",
    "price": "$$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Logistics",
    "desc": "A heat-shielded transfer station for routing resources over the Region 3 rail network. Use Train Rails to connect stations and machines.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 300,
    "kind": "transfer",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#d17b49",
    "buildCost": {
      "obsidian": 80,
      "obsidian_alloy": 20
    },
    "region": "region_3"
  },
  {
    "id": "obsidian_belt",
    "name": "Obsidian Wire",
    "price": "$$$$",
    "tier": 4,
    "complexity": 10,
    "category": "Connection Upgrade",
    "desc": "A reinforced solid-resource wire that resists extreme heat. Still slower than rail transport across the Magma Sea.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#554b50",
    "buildCost": {
      "obsidian": 20,
      "obsidian_alloy": 5
    },
    "region": "region_3"
  },
  {
    "id": "shale_extractor",
    "name": "Shale Extractor",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Extraction",
    "desc": "Cuts ferric shale from the dry basin floor.",
    "ins": [],
    "outs": [
      "ferric_shale"
    ],
    "power": 900,
    "kind": "producer",
    "rate": 0.72,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#a88a65",
    "region": "region_4",
    "siteResource": "ferric_shale",
    "buildCost": {
      "obsidian": 35,
      "carbon_alloy": 45,
      "copper_alloy": 30
    }
  },
  {
    "id": "basalt_quarry",
    "name": "Basalt Quarry",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Extraction",
    "desc": "Splits dense basalt shelves into industrial feedstock.",
    "ins": [],
    "outs": [
      "basaltite"
    ],
    "power": 1300,
    "kind": "producer",
    "rate": 0.58,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#73747a",
    "region": "region_4",
    "siteResource": "basaltite",
    "buildCost": {
      "obsidian_alloy": 20,
      "steel": 80,
      "nytherium_alloy": 35
    }
  },
  {
    "id": "geode_harvester",
    "name": "Geode Harvester",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Extraction",
    "desc": "Carefully extracts rare geode crystals.",
    "ins": [],
    "outs": [
      "geode_crystal"
    ],
    "power": 1600,
    "kind": "producer",
    "rate": 0.3,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9b82b7",
    "region": "region_4",
    "siteResource": "geode_crystal",
    "buildCost": {
      "obsidian_alloy": 30,
      "selecrust": 40,
      "magnetic_alloy": 35
    }
  },
  {
    "id": "brine_pump",
    "name": "Brine Pump",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Extraction",
    "desc": "Pumps mineral-rich brine from deep salt pockets.",
    "ins": [],
    "outs": [
      "brine"
    ],
    "power": 1100,
    "kind": "producer",
    "rate": 0.52,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#6e9caa",
    "region": "region_4",
    "siteResource": "brine",
    "buildCost": {
      "obsidian": 25,
      "nytherium_alloy": 35,
      "tyrite": 45
    }
  },
  {
    "id": "wasteland_kiln",
    "name": "Wasteland Kiln",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Processing",
    "desc": "Bakes ferric shale into dense shale coke.",
    "ins": [
      "ferric_shale"
    ],
    "outs": [
      "shale_coke"
    ],
    "power": 2100,
    "kind": "process",
    "rate": 0.82,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#b17a4f",
    "region": "region_4",
    "recipes": [
      {
        "inputs": [
          "ferric_shale"
        ],
        "outputs": [
          "shale_coke"
        ]
      }
    ],
    "buildCost": {
      "obsidian": 35,
      "steel": 55,
      "hydron": 40
    }
  },
  {
    "id": "basalt_press",
    "name": "Basalt Press",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Processing",
    "desc": "Compresses Basaltite with Shale Coke into durable Basalt Plates.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "basalt_plate"
    ],
    "power": 2800,
    "kind": "process",
    "rate": 0.68,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#74777e",
    "region": "region_4",
    "recipes": [
      {
        "inputs": [
          "basaltite",
          "shale_coke"
        ],
        "outputs": [
          "basalt_plate"
        ]
      }
    ],
    "buildCost": {
      "obsidian_alloy": 25,
      "chrome": 80,
      "carbon_alloy": 65
    }
  },
  {
    "id": "geode_resonator",
    "name": "Geode Resonator",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Processing",
    "desc": "Fuses Geode Crystal with Obsidian into precision Geode Lenses.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "geode_lens"
    ],
    "power": 3600,
    "kind": "process",
    "rate": 0.44,
    "shape": "circle(50%)",
    "shapeColor": "#a48ac5",
    "region": "region_4",
    "recipes": [
      {
        "inputs": [
          "geode_crystal",
          "obsidian"
        ],
        "outputs": [
          "geode_lens"
        ]
      }
    ],
    "buildCost": {
      "selecrust": 65,
      "magnetic_alloy": 50,
      "obsidian_alloy": 25
    }
  },
  {
    "id": "wasteland_foundry",
    "name": "Wasteland Foundry",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Processing",
    "desc": "Forges Basalt Plate and Geode Lens into Wasteland Composite.",
    "ins": [
      "any",
      "any"
    ],
    "outs": [
      "wasteland_composite"
    ],
    "power": 5200,
    "kind": "process",
    "rate": 0.36,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9a806d",
    "region": "region_4",
    "recipes": [
      {
        "inputs": [
          "basalt_plate",
          "geode_lens"
        ],
        "outputs": [
          "wasteland_composite"
        ]
      }
    ],
    "buildCost": {
      "basalt_plate": 80,
      "geode_lens": 30,
      "obsidian_alloy": 50
    }
  },
  {
    "id": "shale_generator",
    "name": "Shale Generator",
    "price": "$$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Power",
    "desc": "Burns Shale Coke with Brine coolant to produce 18,000 Power.",
    "ins": [
      "shale_coke",
      "brine"
    ],
    "outs": [],
    "power": 0,
    "kind": "generator",
    "rate": 0,
    "shape": "circle(50%)",
    "shapeColor": "#cf8a52",
    "generation": 18000,
    "fuelInputs": {
      "shale_coke": 3,
      "brine": 1
    },
    "fuelDuration": 90,
    "buildCost": {
      "basalt_plate": 65,
      "geode_lens": 15,
      "obsidian_alloy": 35
    },
    "region": "region_4"
  },
  {
    "id": "wasteland_rail_depot",
    "name": "Wasteland Rail Depot",
    "price": "$$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Logistics",
    "desc": "A rugged freight depot for physical trains across the wasteland.",
    "ins": [
      "any"
    ],
    "outs": [
      "any"
    ],
    "power": 650,
    "kind": "transfer",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#a68b6b",
    "buildCost": {
      "basalt_plate": 80,
      "wasteland_composite": 25,
      "obsidian_alloy": 20
    },
    "trainStation": true,
    "region": "region_4"
  },
  {
    "id": "wasteland_wire",
    "name": "Wasteland Wire",
    "price": "$$$$$",
    "tier": 5,
    "complexity": 11,
    "category": "Connection Upgrade",
    "desc": "Dust-sealed high-capacity solid-resource wire for long wasteland routes.",
    "ins": [],
    "outs": [],
    "power": 0,
    "kind": "connection",
    "rate": 0,
    "shape": "polygon(50% 0%,95% 25%,80% 90%,20% 90%,5% 25%)",
    "shapeColor": "#9d896f",
    "buildCost": {
      "basalt_plate": 20,
      "wasteland_composite": 5
    },
    "region": "region_4"
  }
];
const wires=[
  {
    "id": "material",
    "name": "Basic Wire",
    "medium": "Solid resources",
    "color": "#879bb7",
    "style": "solid",
    "desc": "Free. Transports solid resources at normal speeds with a low per-second cap.",
    "price": "Free",
    "state": "solid",
    "capacityLabel": "Low",
    "speedMultiplier": 1,
    "buildCost": {}
  },
  {
    "id": "pipe",
    "name": "Basic Pipe",
    "medium": "Liquids and gases",
    "color": "#62a9bf",
    "style": "solid",
    "desc": "Free. Transports liquids and gases at normal speeds with low capacity and per-second cap.",
    "price": "Free",
    "state": "fluid",
    "capacityLabel": "Low",
    "speedMultiplier": 1,
    "buildCost": {}
  },
  {
    "id": "power",
    "name": "Basic Cable",
    "medium": "Electricity",
    "color": "#d4ad70",
    "style": "dash",
    "desc": "Free. Transports power with a capacity of 20.",
    "price": "Free",
    "capacity": 20,
    "speedMultiplier": 1,
    "buildCost": {}
  },
  {
    "id": "power_silver",
    "name": "Silver Cable",
    "medium": "Electricity",
    "color": "#b8c1cc",
    "style": "dash",
    "desc": "Costs the listed materials. Improved power cable with a capacity of 1000.",
    "price": "$",
    "capacity": 1000,
    "unlockMachine": "silver_cable",
    "speedMultiplier": 1,
    "buildCost": {
      "copper_ingot": 5,
      "virell_ingot": 10
    }
  },
  {
    "id": "material_advanced",
    "name": "Advanced Wire",
    "medium": "Solid resources",
    "color": "#8cae9b",
    "style": "solid",
    "desc": "Costs the listed materials. Moves more solid resources at faster speeds.",
    "price": "$$",
    "state": "solid",
    "capacityLabel": "High",
    "unlockMachine": "advanced_wire",
    "speedMultiplier": 1.5,
    "buildCost": {
      "iron_ingot": 10,
      "gold_ingot": 5
    }
  },
  {
    "id": "pipe_advanced",
    "name": "Advanced Pipe",
    "medium": "Liquids and gases",
    "color": "#7b9fc0",
    "style": "solid",
    "desc": "Costs the listed materials. Moves liquids and gases faster with more capacity.",
    "price": "$$",
    "state": "fluid",
    "capacityLabel": "High",
    "unlockMachine": "advanced_pipe",
    "speedMultiplier": 1.5,
    "buildCost": {
      "gold_ingot": 20,
      "virell_ingot": 5
    }
  },
  {
    "id": "power_aureth",
    "name": "Aureth Cable",
    "medium": "Electricity",
    "color": "#d4c28c",
    "style": "solid",
    "desc": "Power cable with maximum capacity 10,000 Power.",
    "price": "$$$$",
    "state": "power",
    "capacityLabel": "10000",
    "capacity": 10000,
    "unlockMachine": "aureth_cable",
    "speedMultiplier": 1,
    "buildCost": {
      "aureth_ingot": 10
    }
  },
  {
    "id": "material_aureth",
    "name": "Aureth Wire",
    "medium": "Solid resources",
    "color": "#b2a5c8",
    "style": "solid",
    "desc": "Faster solid-resource wire.",
    "price": "$$$$",
    "state": "solid",
    "capacityLabel": "500",
    "capacity": 500,
    "unlockMachine": "aureth_wire",
    "speedMultiplier": 2.1,
    "buildCost": {
      "aureth_ingot": 5
    }
  },
  {
    "id": "pipe_aureth",
    "name": "Aureth Pipe",
    "medium": "Liquids and gases",
    "color": "#83b9b4",
    "style": "solid",
    "desc": "Faster, higher-capacity liquid and gas pipe.",
    "price": "$$$$",
    "state": "fluid",
    "capacityLabel": "500",
    "capacity": 500,
    "unlockMachine": "aureth_pipe",
    "speedMultiplier": 2.1,
    "buildCost": {
      "aureth_ingot": 10
    }
  },
  {
    "id": "train_rail",
    "name": "Train Rails",
    "medium": "Solid resources",
    "color": "#8c8f99",
    "style": "solid",
    "desc": "A physical freight-train route for Train Station I/O and compatible logistics modules. Trains travel along the connected rail path.",
    "price": "$$$$",
    "state": "solid",
    "capacityLabel": "10000",
    "capacity": 10000,
    "unlockMachine": "train_rails",
    "speedMultiplier": 5,
    "buildCost": {
      "carbon_alloy": 5
    }
  },
  {
    "id": "material_obsidian",
    "name": "Obsidian Wire",
    "medium": "Solid resources",
    "color": "#ed8753",
    "style": "solid",
    "desc": "Heat-resistant solid-resource wire. Region 3 heat still slows solid-resource transport.",
    "price": "$$$$",
    "state": "solid",
    "capacityLabel": "High",
    "capacity": 1200,
    "unlockMachine": "obsidian_belt",
    "speedMultiplier": 2.5,
    "buildCost": {
      "obsidian": 20,
      "obsidian_alloy": 5
    }
  },
  {
    "id": "material_wasteland",
    "name": "Wasteland Wire",
    "medium": "Solid resources",
    "color": "#c6a47b",
    "style": "solid",
    "desc": "Dust-sealed, high-capacity solid-resource wire.",
    "price": "$$$$$",
    "state": "solid",
    "capacityLabel": "Very high",
    "capacity": 2400,
    "unlockMachine": "wasteland_wire",
    "speedMultiplier": 3.2,
    "buildCost": {
      "basalt_plate": 20,
      "wasteland_composite": 5
    }
  }
];
window.ALEDEHO_MACHINE_CATALOG=machines;window.ALEDEHO_WIRE_TYPES=wires;
})();
