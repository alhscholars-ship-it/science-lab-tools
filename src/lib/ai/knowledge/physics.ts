import type { ScienceTopicKnowledge } from "./types";

export type { ScienceTopicKnowledge };

export const physicsKnowledge: ScienceTopicKnowledge[] = [
  {
    keywords: [
      "newton",
      "force",
      "acceleration",
      "mass",
    ],

    title: "Newton's Second Law",

    category: "Physics",

    definition:
      "The acceleration of an object is directly proportional to the net external force acting on it and inversely proportional to its mass.",

    explanation:
      "Newton's Second Law explains the relationship between force, mass, and acceleration. The net force acting on an object equals its mass multiplied by its acceleration.",

    romanUrduExplanation:
      "Force aik dhakka ya khainchao hoti hai jo kisi cheez ki harkat, raftaar, ya simt badal sakti hai. Newton ke Second Law ke mutabiq, net force mass aur acceleration ko multiply karne se milti hai.",

    formula: "F = m × a",

    example:
      "A 5 kg object accelerating at 2 m/s² experiences a force of 10 N.",

    units: [
      "Newton (N)",
      "kg",
      "m/s²",
    ],

    variables: [
      {
        symbol: "F",
        name: "Net force",
        unit: "N",
        description: "Vector sum of all forces acting on the object.",
      },
      {
        symbol: "m",
        name: "Mass",
        unit: "kg",
        description: "Measure of an object's inertia.",
      },
      {
        symbol: "a",
        name: "Acceleration",
        unit: "m/s²",
        description: "Rate of change of velocity over time.",
      },
    ],

    applications: [
      "Vehicle braking, crash-safety engineering, and propulsion design",
      "Predicting motion under known forces in mechanics problems",
    ],

    commonMisconceptions: [
      "A non-zero net force causes acceleration, not constant velocity.",
      "Mass is an intrinsic property in kilograms, whereas weight is a gravitational force in newtons.",
    ],

    relatedConcepts: [
      "Velocity",
      "Gravity",
    ],

    source: {
      name: "ScienceCalcHub Physics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "velocity",
      "speed",
      "motion",
    ],

    title: "Velocity",

    category: "Physics",

    definition:
      "The rate of change of an object's position (displacement) with respect to time, including its direction of motion.",

    explanation:
      "Velocity describes the rate of change of position with direction. It is a vector quantity.",

    formula: "v = displacement / time",

    example:
      "A car moving 100 meters east in 10 seconds has a velocity of 10 m/s east.",

    units: [
      "m/s",
    ],

    variables: [
      {
        symbol: "v",
        name: "Velocity",
        unit: "m/s",
        description: "Displacement per unit time with direction.",
      },
      {
        symbol: "Δx",
        name: "Displacement",
        unit: "m",
        description: "Straight-line change in position from start to end.",
      },
      {
        symbol: "t",
        name: "Time interval",
        unit: "s",
        description: "Duration over which displacement occurs.",
      },
    ],

    applications: [
      "Kinematics analysis in physics labs and traffic engineering",
      "Trajectory and relative-motion calculations",
    ],

    commonMisconceptions: [
      "Velocity is a vector requiring direction, whereas speed is a scalar magnitude.",
      "An object moving in a circle at constant speed still has a changing velocity because its direction changes.",
    ],

    relatedConcepts: [
      "Newton's Second Law",
      "Gravity",
    ],

    source: {
      name: "ScienceCalcHub Physics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "gravity",
      "free fall",
      "acceleration due to gravity",
    ],

    title: "Gravity",

    category: "Physics",

    definition:
      "The fundamental attractive interaction between masses that pulls objects toward Earth and imparts a standard free-fall acceleration near Earth's surface.",

    explanation:
      "Gravity is the force that attracts objects toward Earth. Objects in free fall accelerate because of gravitational force.",

    formula: "g = 9.8 m/s²",

    example:
      "A dropped object accelerates downward because of Earth's gravity.",

    units: [
      "m/s²",
    ],

    variables: [
      {
        symbol: "g",
        name: "Acceleration due to gravity",
        unit: "m/s²",
        description: "Nominal downward acceleration near Earth's surface (~9.8 m/s²).",
      },
    ],

    applications: [
      "Free-fall and projectile motion calculations",
      "Orbital dynamics and weight determination",
    ],

    commonMisconceptions: [
      "In vacuum (neglecting air resistance), heavy and light objects fall with the same acceleration g.",
      "Gravity varies slightly with altitude and latitude and is weaker on the Moon than on Earth.",
    ],

    relatedConcepts: [
      "Newton's Second Law",
      "Velocity",
    ],

    source: {
      name: "ScienceCalcHub Physics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },

  {
    keywords: [
      "mc2",
      "mc²",
      "e = mc2",
      "e = mc²",
      "mass energy",
      "mass-energy",
      "einstein",
    ],

    title: "Mass-Energy Equivalence (E = mc²)",

    category: "Physics",

    definition:
      "Mass and energy are equivalent and interconvertible; a small amount of mass corresponds to a large amount of energy scaled by the square of the speed of light.",

    explanation:
      "In relativity, 'mc²' comes from Einstein's mass-energy equivalence formula E = mc², where E is energy, m is mass, and c is the speed of light in vacuum (about 3 × 10⁸ m/s). Because c² is huge, even a tiny change in mass equals a large amount of energy.",

    romanUrduExplanation:
      "MC2 ka talluq Einstein ke formula E = mc² se hai, jahan E energy, m mass, aur c roshni ki raftaar (taqreeban 3 × 10⁸ m/s) hai. Chonkay c² bohat bara hota hai, is liye thora sa mass bhi bohat zyada energy ke barabar hota hai.",

    formula: "E = mc²",

    example:
      "In nuclear reactions, a tiny fraction of mass converts into large thermal and radiation energy.",

    units: [
      "Joule (J)",
      "kg",
      "m/s",
    ],

    variables: [
      {
        symbol: "E",
        name: "Energy",
        unit: "J",
        description: "Equivalent energy in joules.",
      },
      {
        symbol: "m",
        name: "Mass",
        unit: "kg",
        description: "Mass in kilograms.",
      },
      {
        symbol: "c",
        name: "Speed of light",
        unit: "m/s",
        description: "Speed of light in vacuum (~2.998 × 10⁸ m/s).",
      },
    ],

    applications: [
      "Nuclear fission and fusion energy calculations",
      "Particle physics and stellar energy release",
    ],

    commonMisconceptions: [
      "mc² is not a force or an object by itself; it is the mass-to-energy conversion factor in E = mc².",
      "Only c is squared in E = mc², not the mass m.",
    ],

    relatedConcepts: [
      "Newton's Second Law",
      "Gravity",
    ],

    source: {
      name: "ScienceCalcHub Physics Knowledge Base",
      level: "Secondary / Undergraduate",
      verified: true,
    },
  },
];
