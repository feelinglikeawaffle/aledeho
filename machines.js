// Aledeho machine and connection catalogue — 23-building baseline.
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
  }
];
const wires=const wires=[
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
  }
];
window.ALEDEHO_MACHINE_CATALOG=machines;
window.ALEDEHO_WIRE_TYPES=wires;
})();
