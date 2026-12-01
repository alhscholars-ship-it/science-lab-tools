export type ScienceTopicKnowledge = {
  keywords: string[];
  title: string;
  explanation: string;
  romanUrduExplanation?: string;
  formula?: string;
  example?: string;
  units?: string[];
  calculators?: string[];
};


export const physicsKnowledge: ScienceTopicKnowledge[] = [

  {
    keywords: [
      "density",
      "mass per unit volume",
      "mass and volume",
    ],

    title:
      "Density",

    explanation:
      "Density is the mass per unit volume of a substance. It is calculated by dividing mass by volume.",

    romanUrduExplanation:
      "Density kisi maday ke unit volume mein mojood mass ko kehte hain. Density nikalne ke liye mass ko volume par divide karte hain.",

    formula:
      "ρ = m / V",

    example:
      "An object with a mass of 200 g and a volume of 50 cm³ has a density of 4 g/cm³.",

    units: [
      "kg/m³",
      "g/cm³",
    ],

    calculators: [
      "/calculators/density-calculator",
    ],
  },

  {
    keywords: [
      "speed",
      "average speed",
      "distance travelled",
      "distance traveled",
    ],

    title:
      "Speed",

    explanation:
      "Speed is a scalar quantity describing how fast an object moves. Average speed equals total distance travelled divided by total elapsed time.",

    romanUrduExplanation:
      "Speed batati hai ke koi cheez kitni tezi se harkat kar rahi hai. Average speed nikalne ke liye total distance ko total time par divide karte hain.",

    formula:
      "Average speed = total distance / total time",

    example:
      "A car travelling 150 km in 3 hours has an average speed of 50 km/h.",

    units: [
      "m/s",
      "km/h",
    ],

    calculators: [
      "/calculators/average-speed-calculator",
    ],
  },



  {
    keywords: [
      "newton",
      "force",
      "acceleration",
      "mass",
    ],

    title:
      "Newton's Second Law",

    explanation:
      "Newton's Second Law explains the relationship between force, mass, and acceleration. The net force acting on an object equals its mass multiplied by its acceleration.",

    romanUrduExplanation:
      "Force aik dhakka ya khainchao hoti hai jo kisi cheez ki harkat, raftaar, ya simt badal sakti hai. Newton ke Second Law ke mutabiq, net force mass aur acceleration ko multiply karne se milti hai.",

    formula:
      "F = m × a",

    example:
      "A 5 kg object accelerating at 2 m/s² experiences a force of 10 N.",

    units: [
      "Newton (N)",
      "kg",
      "m/s²",
    ],

    calculators: [
      "/calculators/force-calculator",
    ],
  },


  {
    keywords: [
      "velocity",
      "displacement",
    ],

    title:
      "Velocity",

    explanation:
      "Velocity is the rate of change of position and is a vector quantity. Average velocity equals displacement divided by elapsed time. Displacement is the change from initial to final position, independent of the path travelled.",

    formula:
      "v = displacement / time",

    example:
      "A car with a displacement of 100 meters east over 10 seconds has an average velocity of 10 m/s east.",

    units: [
      "m/s",
    ],

    calculators: [
      "/calculators/average-velocity-calculator",
    ],
  },


  {
    keywords: [
      "gravity",
      "free fall",
      "acceleration due to gravity",
    ],

    title:
      "Gravity",

    explanation:
      "Gravity is the force that attracts objects toward Earth. Objects in free fall accelerate because of gravitational force.",

    formula:
      "g = 9.8 m/s²",

    example:
      "A dropped object accelerates downward because of Earth's gravity.",

    units: [
      "m/s²",
    ],

    calculators: [
      "/calculators/free-fall-calculator",
    ],
  },

];
