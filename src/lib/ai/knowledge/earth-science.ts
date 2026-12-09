import type { ScienceTopicKnowledge } from "./types";

export const earthScienceKnowledge: ScienceTopicKnowledge[] = [
  {
    keywords: [
      "earth",
      "planet earth",
      "earth science",
    ],

    title: "Earth Science",

    category: "Earth Science",

    definition:
      "The integrated scientific study of Earth's solid interior, crust, hydrosphere, atmosphere, and biosphere and how they interact.",

    explanation:
      "Earth science studies Earth's structure, processes, atmosphere, oceans, and the interactions that shape our planet.",

    example:
      "Earth science helps us understand earthquakes, climate, oceans, and geological changes.",

    units: [
      "kilometers",
      "years",
    ],

    variables: [
      {
        symbol: "d",
        name: "Depth or distance",
        unit: "km",
        description: "Vertical depth into Earth or horizontal geographic distance.",
      },
      {
        symbol: "t",
        name: "Geological time",
        unit: "years",
        description: "Elapsed time across short-term or geological processes.",
      },
    ],

    applications: [
      "Natural hazard assessment and land-use planning",
      "Water resource management and environmental monitoring",
    ],

    commonMisconceptions: [
      "Earth's layers are not static; mantle convection and plate tectonics continuously reshape the surface.",
      "Geological processes happen over millions of years as well as during sudden events.",
    ],

    relatedConcepts: [
      "Earthquakes",
      "Volcanoes",
      "Weather and Climate",
    ],

    source: {
      name: "ScienceCalcHub Earth Science Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "weather",
      "temperature",
      "climate",
    ],

    title: "Weather and Climate",

    category: "Earth Science",

    definition:
      "Weather is the day-to-day state of the atmosphere at a specific place, whereas climate is the long-term statistical average of weather patterns over decades.",

    explanation:
      "Weather describes short-term atmospheric conditions, while climate describes long-term patterns of weather in a region.",

    example:
      "Temperature, humidity, wind, and precipitation are important weather measurements.",

    units: [
      "°C",
      "°F",
      "km/h",
    ],

    variables: [
      {
        symbol: "T",
        name: "Temperature",
        unit: "°C",
        description: "Measure of thermal state of the air.",
      },
      {
        symbol: "v",
        name: "Wind speed",
        unit: "km/h",
        description: "Rate of horizontal air movement.",
      },
    ],

    applications: [
      "Severe weather warnings, aviation, and agriculture scheduling",
      "Long-term water and energy infrastructure planning",
    ],

    commonMisconceptions: [
      "A single cold day or local snowstorm does not disprove a multi-decade warming trend.",
      "Weather and climate are distinct timescales, though climate shapes the probability of weather extremes.",
    ],

    relatedConcepts: [
      "Earth Science",
      "Volcanoes",
      "Earthquakes",
    ],

    source: {
      name: "ScienceCalcHub Earth Science Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "earthquake",
      "seismic",
      "fault",
    ],

    title: "Earthquakes",

    category: "Earth Science",

    definition:
      "Sudden ground shaking caused by the rapid release of elastic strain energy along faults or tectonic boundaries in Earth's lithosphere.",

    explanation:
      "Earthquakes occur when energy stored in Earth's crust is suddenly released, creating seismic waves.",

    example:
      "Seismographs measure earthquake vibrations and help scientists study seismic activity.",

    units: [
      "magnitude",
    ],

    variables: [
      {
        symbol: "M",
        name: "Moment magnitude",
        unit: "magnitude",
        description: "Logarithmic measure of seismic energy released at the source.",
      },
    ],

    applications: [
      "Seismic hazard mapping and earthquake-resistant structural design",
      "Early-warning seismic monitoring networks",
    ],

    commonMisconceptions: [
      "Magnitude measures energy released at the source, whereas intensity describes local shaking effects at a location.",
      "Earthquakes can occur along intraplate faults as well as major plate boundaries.",
    ],

    relatedConcepts: [
      "Earth Science",
      "Volcanoes",
      "Weather and Climate",
    ],

    source: {
      name: "ScienceCalcHub Earth Science Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "volcano",
      "volcanic",
      "lava",
    ],

    title: "Volcanoes",

    category: "Earth Science",

    definition:
      "Vents or fissures in Earth's crust through which molten rock (magma), volcanic gases, and pyroclastic material erupt onto the surface or seafloor.",

    explanation:
      "Volcanoes are openings in Earth's crust where magma, gases, and ash can reach the surface.",

    example:
      "Volcanic eruptions can create new land and affect the environment.",

    units: [
      "temperature",
    ],

    variables: [
      {
        symbol: "T",
        name: "Magma or lava temperature",
        unit: "°C",
        description: "Thermal state of molten rock influencing viscosity and flow.",
      },
    ],

    applications: [
      "Geothermal energy exploration and volcanic hazard monitoring",
      "Studying mantle melting and crust formation",
    ],

    commonMisconceptions: [
      "Magma is molten rock beneath Earth's surface, while lava is molten rock that has reached the surface.",
      "Not all volcanic eruptions are explosive; basaltic lava can erupt effusively as flowing streams.",
    ],

    relatedConcepts: [
      "Earthquakes",
      "Earth Science",
      "Weather and Climate",
    ],

    source: {
      name: "ScienceCalcHub Earth Science Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },
];
