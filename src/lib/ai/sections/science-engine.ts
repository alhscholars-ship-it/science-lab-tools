import { type SectionResponse } from "./conversation-memory";

export function handleScienceSection(q: string, ur: boolean): SectionResponse | null {
  const low = q.toLowerCase().trim();

  if (/^(hello|hi|hey|salam|assalam\s*o\s*alaikum|assalamualaikum|aoa|acha|ok|okay)\b/i.test(low)) {
    return {
      introduction: "ASK AI — Science Mentor",
      explanation: ur
        ? "Wa Alaikum Assalam / Hello! Main ASK AI hoon. Aap mujh se Physics, Chemistry, Biology, Space, ya kisi bhi science concept aur formula ke baray mein aasaan Roman Urdu ya English mein pooch sakte hain."
        : "Hello! I am ASK AI. Ask me about Physics, Chemistry, Biology, space, formulas, or step-by-step science concepts in English or Roman Urdu.",
      formula: null,
    };
  }

  if (/\b(ohm|ohms\s+law|voltage|current|resistance|ampere)\b/.test(low)) {
    return {
      introduction: "Science Engine: Physics — Ohm's Law",
      explanation: ur
        ? "Ohm's Law ke mutabiq kisi conductor mein current (I) voltage (V) ke barah-e-rast mutanasib (directly proportional) hota hai jab temperature mustaqil ho. Misaal: V = 12V, R = 4 ohm => I = 12 / 4 = 3A."
        : "Ohm's Law states that current (I) through a conductor is directly proportional to voltage (V) at constant temperature. Example: V = 12V, R = 4 ohm => I = 12 / 4 = 3A.",
      formula: "V = I * R",
    };
  }

  if (/\b(newton|force|mass|acceleration|velocity|density|molarity|kinetic|potential)\b/.test(low)) {
    return null;
  }
  if (/\b(newton.*second|second.*law|force aur acceleration)\b/.test(low)) {
    return null;
  }
  if (/\b(newton|force|acceleration|momentum|gravity|kinematics|work|energy|power)\b/.test(low)) {
    return {
      introduction: "Science Engine: Physics — Mechanics",
      explanation: ur
        ? "Newton's 2nd Law ke mutabiq force mass aur acceleration ka hasil-e-zarb hai (F = m*a), momentum p = m*v, aur kinetic energy KE = 0.5*m*v^2. Misaal: m = 5 kg, a = 3 m/s^2 => F = 15 N."
        : "Newton's second law gives force F = m*a, linear momentum p = m*v, and kinetic energy KE = 0.5*m*v^2. Example: m = 5 kg, a = 3 m/s^2 => F = 15 N.",
      formula: "F = m * a,  KE = 0.5 * m * v^2",
    };
  }

  if (/\b(chemistry|atom|molecule|mole|molarity|ph|acid|base|reaction|periodic|element|compound)\b/.test(low)) {
    return {
      introduction: "Science Engine: Chemistry",
      explanation: ur
        ? "Chemistry maaday (matter) ki tarkeeb, properties, aur chemical reactions ka ilm hai. pH 0 se 14 ke darmiyan acidity/basicity batata hai (<7 acidic, 7 neutral, >7 basic), aur Molarity M = moles / liters."
        : "Chemistry studies matter, atomic structure, bonding, and chemical reactions. pH measures acidity/basicity (0-14 scale), and molarity is M = moles of solute / liters of solution.",
      formula: "M = n / V(L),  pH = -log10[H+]",
    };
  }

  if (/\b(biology|cell|dna|rna|gene|photosynthesis|mitosis|evolution|enzyme|ecosystem)\b/.test(low)) {
    return {
      introduction: "Science Engine: Biology",
      explanation: ur
        ? "Biology zindah jandaroon ka ilm hai. Cell buniyadi ikai hai, DNA genetic maloomat rakhta hai, aur photosynthesis mein pauday roshni ki madad se CO2 aur H2O ko glucose aur O2 mein badaltay hain."
        : "Biology studies living organisms. Cells are the basic structural unit, DNA stores genetic information, and photosynthesis converts CO2 and H2O into glucose and O2 using light.",
      formula: "6CO2 + 6H2O -> C6H12O6 + 6O2",
    };
  }

  if (/\b(physics|astronomy|planet|solar\s+system|earth|science|formula)\b/.test(low)) {
    return {
      introduction: "Science Engine: Physics & Natural Sciences",
      explanation: ur
        ? "Physics aur science maaday (matter), energy, forces, motion, aur qudrati qawanoon ka mutala kartay hain—masalan gravity, light, electricity, aur heat. Aap kisi bhi topic ya formula ke baray mein mazeed pooch sakte hain."
        : "Science and physics study the natural world, matter, energy, motion, forces, and fundamental laws such as gravity, electricity, waves, and chemical or biological systems.",
      formula: null,
    };
  }

  return null;
}
