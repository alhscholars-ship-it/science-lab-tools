export type ScienceDiscipline =
  | "physics"
  | "chemistry"
  | "biology"
  | "engineering"
  | "thermodynamics"
  | "optics-quantum";

export interface SolverCatalogEntry {
  slug: string;
  title: string;
  discipline: ScienceDiscipline;
  execute: (input: Record<string, unknown>) => unknown;
}

import { calculateAcCircuit as calculateAcCircuit_1 } from "./ac-circuit";
import { calculateArrheniusRate as calculateArrheniusRate_2 } from "./arrhenius";
import { calculateBeerLambert as calculateBeerLambert_3 } from "./beer-lambert";
import { calculateTorricelliEfflux as calculateTorricelliEfflux_4 } from "./bernoulli-flow";
import { calculateBernoulliTotalPressure as calculateBernoulliTotalPressure_5 } from "./bernoulli-flow";
import { calculateStraightWireMagneticField as calculateStraightWireMagneticField_6 } from "./biot-savart";
import { calculateCircularCoilCenterField as calculateCircularCoilCenterField_7 } from "./biot-savart";
import { calculateBlackbodyRadiation as calculateBlackbodyRadiation_8 } from "./blackbody-radiation";
import { calculateBohrRydbergTransition as calculateBohrRydbergTransition_9 } from "./bohr-rydberg";
import { calculateBraggLatticeSpacing as calculateBraggLatticeSpacing_10 } from "./braggs-law";
import { calculateBrewsterAndCriticalAngle as calculateBrewsterAndCriticalAngle_11 } from "./brewster-critical-angle";
import { calculateBufferPh as calculateBufferPh_12 } from "./buffer-ph";
import { calculateBuoyancyArchimedes as calculateBuoyancyArchimedes_13 } from "./buoyancy-archimedes";
import { calculateCalorimetryHeat as calculateCalorimetryHeat_14 } from "./calorimetry";
import { calculateThermalEquilibrium as calculateThermalEquilibrium_15 } from "./calorimetry";
import { calculateCarnotThermodynamics as calculateCarnotThermodynamics_16 } from "./carnot-thermodynamics";
import { calculateChemicalEquilibrium as calculateChemicalEquilibrium_17 } from "./chemical-equilibrium";
import { calculateColligativeProperties as calculateColligativeProperties_18 } from "./colligative-properties";
import { calculateComptonScattering as calculateComptonScattering_19 } from "./compton-scattering";
import { calculateCoulombForce as calculateCoulombForce_20 } from "./coulombs-law";
import { calculatePointChargeElectricField as calculatePointChargeElectricField_21 } from "./coulombs-law";
import { calculatePhotonEnergy as calculatePhotonEnergy_22 } from "./de-broglie-photon";
import { calculateDeBroglieWavelength as calculateDeBroglieWavelength_23 } from "./de-broglie-photon";
import { calculateDiffractionGrating as calculateDiffractionGrating_24 } from "./diffraction-grating";
import { calculateVolumetricDilution as calculateVolumetricDilution_25 } from "./dilution-series";
import { calculateDopplerShift as calculateDopplerShift_26 } from "./doppler-shift";
import { calculateDoubleSlitInterference as calculateDoubleSlitInterference_27 } from "./double-slit-interference";
import { calculateFaradayFluxEmf as calculateFaradayFluxEmf_28 } from "./faraday-induction";
import { calculateSelfInductanceEmf as calculateSelfInductanceEmf_29 } from "./faraday-induction";
import { calculateMagneticFlux as calculateMagneticFlux_30 } from "./faradays-law";
import { calculateInducedEmfMagnitude as calculateInducedEmfMagnitude_31 } from "./faradays-law";
import { calculateFirstOrderKinetics as calculateFirstOrderKinetics_32 } from "./first-order-kinetics";
import { calculateIdealGasPressure as calculateIdealGasPressure_33 } from "./gas-law";
import { calculateGibbsFreeEnergy as calculateGibbsFreeEnergy_34 } from "./gibbs-free-energy";
import { calculateHardyWeinberg as calculateHardyWeinberg_35 } from "./hardy-weinberg";
import { calculateSimplePendulum as calculateSimplePendulum_36 } from "./harmonic-oscillator";
import { calculateMassSpringOscillator as calculateMassSpringOscillator_37 } from "./harmonic-oscillator";
import { calculateSensibleHeat as calculateSensibleHeat_38 } from "./heat-transfer";
import { calculateSteadyConductionRate as calculateSteadyConductionRate_39 } from "./heat-transfer";
import { calculateHendersonHasselbalchPh as calculateHendersonHasselbalchPh_40 } from "./henderson-hasselbalch";
import { calculateHookesLawAndElasticity as calculateHookesLawAndElasticity_41 } from "./hookes-law-elasticity";
import { calculateIdealGasPressure as calculateIdealGasPressure_42 } from "./ideal-gas-law";
import { calculateInclinedPlane as calculateInclinedPlane_43 } from "./inclined-plane";
import { calculateLorentzForce as calculateLorentzForce_44 } from "./lorentz-force";
import { calculateMichaelisMenten as calculateMichaelisMenten_45 } from "./michaelis-menten";
import { calculateNernstPotential as calculateNernstPotential_46 } from "./nernst-potential";
import { calculateCircularOrbit as calculateCircularOrbit_47 } from "./orbital-mechanics";
import { calculateOsmoticPressure as calculateOsmoticPressure_48 } from "./osmotic-pressure";
import { calculateParallelPlateCapacitor as calculateParallelPlateCapacitor_49 } from "./parallel-plate-capacitor";
import { calculatePoiseuilleFlow as calculatePoiseuilleFlow_50 } from "./poiseuille-flow";
import { calculatePopulationGrowth as calculatePopulationGrowth_51 } from "./population-growth";
import { calculateProjectileMotion as calculateProjectileMotion_52 } from "./projectile-motion";
import { calculateRadioactiveDecay as calculateRadioactiveDecay_53 } from "./radioactive-decay";
import { calculateRcCircuit as calculateRcCircuit_54 } from "./rc-circuit";
import { calculateReynoldsNumber as calculateReynoldsNumber_55 } from "./reynolds-number";
import { calculateRlcResonance as calculateRlcResonance_56 } from "./rlc-resonance";
import { calculatePowerDecibels as calculatePowerDecibels_57 } from "./signal-decibels";
import { calculateSnellsLaw as calculateSnellsLaw_58 } from "./snells-law";
import { calculateSpecialRelativity as calculateSpecialRelativity_59 } from "./special-relativity";
import { calculateTwoReactantStoichiometry as calculateTwoReactantStoichiometry_60 } from "./stoichiometry";
import { calculateThermalExpansion as calculateThermalExpansion_61 } from "./thermal-expansion";
import { calculateThinLens as calculateThinLens_62 } from "./thin-lens";
import { calculateVanDerWaalsPressure as calculateVanDerWaalsPressure_63 } from "./van-der-waals";

export const SCIENCE_SOLVER_CATALOG: readonly SolverCatalogEntry[] = [
  { slug: "ac-circuit", title: "Ac Circuit", discipline: "engineering", execute: (input) => calculateAcCircuit_1(input as never) },
  { slug: "arrhenius", title: "Arrhenius Rate", discipline: "chemistry", execute: (input) => calculateArrheniusRate_2(input as never) },
  { slug: "beer-lambert", title: "Beer Lambert", discipline: "chemistry", execute: (input) => calculateBeerLambert_3(input as never) },
  { slug: "bernoulli-flow-torricelli-efflux", title: "Torricelli Efflux", discipline: "engineering", execute: (input) => calculateTorricelliEfflux_4(input as never) },
  { slug: "bernoulli-flow-bernoulli-total-pressure", title: "Bernoulli Total Pressure", discipline: "engineering", execute: (input) => calculateBernoulliTotalPressure_5(input as never) },
  { slug: "biot-savart-straight-wire-magnetic-field", title: "Straight Wire Magnetic Field", discipline: "physics", execute: (input) => calculateStraightWireMagneticField_6(input as never) },
  { slug: "biot-savart-circular-coil-center-field", title: "Circular Coil Center Field", discipline: "physics", execute: (input) => calculateCircularCoilCenterField_7(input as never) },
  { slug: "blackbody-radiation", title: "Blackbody Radiation", discipline: "optics-quantum", execute: (input) => calculateBlackbodyRadiation_8(input as never) },
  { slug: "bohr-rydberg", title: "Bohr Rydberg Transition", discipline: "optics-quantum", execute: (input) => calculateBohrRydbergTransition_9(input as never) },
  { slug: "braggs-law", title: "Bragg Lattice Spacing", discipline: "optics-quantum", execute: (input) => calculateBraggLatticeSpacing_10(input as never) },
  { slug: "brewster-critical-angle", title: "Brewster And Critical Angle", discipline: "optics-quantum", execute: (input) => calculateBrewsterAndCriticalAngle_11(input as never) },
  { slug: "buffer-ph", title: "Buffer Ph", discipline: "chemistry", execute: (input) => calculateBufferPh_12(input as never) },
  { slug: "buoyancy-archimedes", title: "Buoyancy Archimedes", discipline: "physics", execute: (input) => calculateBuoyancyArchimedes_13(input as never) },
  { slug: "calorimetry-calorimetry-heat", title: "Calorimetry Heat", discipline: "thermodynamics", execute: (input) => calculateCalorimetryHeat_14(input as never) },
  { slug: "calorimetry-thermal-equilibrium", title: "Thermal Equilibrium", discipline: "thermodynamics", execute: (input) => calculateThermalEquilibrium_15(input as never) },
  { slug: "carnot-thermodynamics", title: "Carnot Thermodynamics", discipline: "thermodynamics", execute: (input) => calculateCarnotThermodynamics_16(input as never) },
  { slug: "chemical-equilibrium", title: "Chemical Equilibrium", discipline: "chemistry", execute: (input) => calculateChemicalEquilibrium_17(input as never) },
  { slug: "colligative-properties", title: "Colligative Properties", discipline: "chemistry", execute: (input) => calculateColligativeProperties_18(input as never) },
  { slug: "compton-scattering", title: "Compton Scattering", discipline: "optics-quantum", execute: (input) => calculateComptonScattering_19(input as never) },
  { slug: "coulombs-law-coulomb-force", title: "Coulomb Force", discipline: "physics", execute: (input) => calculateCoulombForce_20(input as never) },
  { slug: "coulombs-law-point-charge-electric-field", title: "Point Charge Electric Field", discipline: "physics", execute: (input) => calculatePointChargeElectricField_21(input as never) },
  { slug: "de-broglie-photon-photon-energy", title: "Photon Energy", discipline: "optics-quantum", execute: (input) => calculatePhotonEnergy_22(input as never) },
  { slug: "de-broglie-photon-de-broglie-wavelength", title: "De Broglie Wavelength", discipline: "optics-quantum", execute: (input) => calculateDeBroglieWavelength_23(input as never) },
  { slug: "diffraction-grating", title: "Diffraction Grating", discipline: "optics-quantum", execute: (input) => calculateDiffractionGrating_24(input as never) },
  { slug: "dilution-series", title: "Volumetric Dilution", discipline: "chemistry", execute: (input) => calculateVolumetricDilution_25(input as never) },
  { slug: "doppler-shift", title: "Doppler Shift", discipline: "physics", execute: (input) => calculateDopplerShift_26(input as never) },
  { slug: "double-slit-interference", title: "Double Slit Interference", discipline: "optics-quantum", execute: (input) => calculateDoubleSlitInterference_27(input as never) },
  { slug: "faraday-induction-faraday-flux-emf", title: "Faraday Flux Emf", discipline: "chemistry", execute: (input) => calculateFaradayFluxEmf_28(input as never) },
  { slug: "faraday-induction-self-inductance-emf", title: "Self Inductance Emf", discipline: "chemistry", execute: (input) => calculateSelfInductanceEmf_29(input as never) },
  { slug: "faradays-law-magnetic-flux", title: "Magnetic Flux", discipline: "physics", execute: (input) => calculateMagneticFlux_30(input as never) },
  { slug: "faradays-law-induced-emf-magnitude", title: "Induced Emf Magnitude", discipline: "physics", execute: (input) => calculateInducedEmfMagnitude_31(input as never) },
  { slug: "first-order-kinetics", title: "First Order Kinetics", discipline: "chemistry", execute: (input) => calculateFirstOrderKinetics_32(input as never) },
  { slug: "gas-law", title: "Ideal Gas Pressure", discipline: "chemistry", execute: (input) => calculateIdealGasPressure_33(input as never) },
  { slug: "gibbs-free-energy", title: "Gibbs Free Energy", discipline: "thermodynamics", execute: (input) => calculateGibbsFreeEnergy_34(input as never) },
  { slug: "hardy-weinberg", title: "Hardy Weinberg", discipline: "biology", execute: (input) => calculateHardyWeinberg_35(input as never) },
  { slug: "harmonic-oscillator-simple-pendulum", title: "Simple Pendulum", discipline: "physics", execute: (input) => calculateSimplePendulum_36(input as never) },
  { slug: "harmonic-oscillator-mass-spring-oscillator", title: "Mass Spring Oscillator", discipline: "physics", execute: (input) => calculateMassSpringOscillator_37(input as never) },
  { slug: "heat-transfer-sensible-heat", title: "Sensible Heat", discipline: "thermodynamics", execute: (input) => calculateSensibleHeat_38(input as never) },
  { slug: "heat-transfer-steady-conduction-rate", title: "Steady Conduction Rate", discipline: "thermodynamics", execute: (input) => calculateSteadyConductionRate_39(input as never) },
  { slug: "henderson-hasselbalch", title: "Henderson Hasselbalch Ph", discipline: "chemistry", execute: (input) => calculateHendersonHasselbalchPh_40(input as never) },
  { slug: "hookes-law-elasticity", title: "Hookes Law And Elasticity", discipline: "physics", execute: (input) => calculateHookesLawAndElasticity_41(input as never) },
  { slug: "ideal-gas-law", title: "Ideal Gas Pressure", discipline: "chemistry", execute: (input) => calculateIdealGasPressure_42(input as never) },
  { slug: "inclined-plane", title: "Inclined Plane", discipline: "physics", execute: (input) => calculateInclinedPlane_43(input as never) },
  { slug: "lorentz-force", title: "Lorentz Force", discipline: "physics", execute: (input) => calculateLorentzForce_44(input as never) },
  { slug: "michaelis-menten", title: "Michaelis Menten", discipline: "biology", execute: (input) => calculateMichaelisMenten_45(input as never) },
  { slug: "nernst-potential", title: "Nernst Potential", discipline: "chemistry", execute: (input) => calculateNernstPotential_46(input as never) },
  { slug: "orbital-mechanics", title: "Circular Orbit", discipline: "physics", execute: (input) => calculateCircularOrbit_47(input as never) },
  { slug: "osmotic-pressure", title: "Osmotic Pressure", discipline: "chemistry", execute: (input) => calculateOsmoticPressure_48(input as never) },
  { slug: "parallel-plate-capacitor", title: "Parallel Plate Capacitor", discipline: "engineering", execute: (input) => calculateParallelPlateCapacitor_49(input as never) },
  { slug: "poiseuille-flow", title: "Poiseuille Flow", discipline: "engineering", execute: (input) => calculatePoiseuilleFlow_50(input as never) },
  { slug: "population-growth", title: "Population Growth", discipline: "biology", execute: (input) => calculatePopulationGrowth_51(input as never) },
  { slug: "projectile-motion", title: "Projectile Motion", discipline: "physics", execute: (input) => calculateProjectileMotion_52(input as never) },
  { slug: "radioactive-decay", title: "Radioactive Decay", discipline: "physics", execute: (input) => calculateRadioactiveDecay_53(input as never) },
  { slug: "rc-circuit", title: "Rc Circuit", discipline: "engineering", execute: (input) => calculateRcCircuit_54(input as never) },
  { slug: "reynolds-number", title: "Reynolds Number", discipline: "engineering", execute: (input) => calculateReynoldsNumber_55(input as never) },
  { slug: "rlc-resonance", title: "Rlc Resonance", discipline: "engineering", execute: (input) => calculateRlcResonance_56(input as never) },
  { slug: "signal-decibels", title: "Power Decibels", discipline: "engineering", execute: (input) => calculatePowerDecibels_57(input as never) },
  { slug: "snells-law", title: "Snells Law", discipline: "optics-quantum", execute: (input) => calculateSnellsLaw_58(input as never) },
  { slug: "special-relativity", title: "Special Relativity", discipline: "physics", execute: (input) => calculateSpecialRelativity_59(input as never) },
  { slug: "stoichiometry", title: "Two Reactant Stoichiometry", discipline: "chemistry", execute: (input) => calculateTwoReactantStoichiometry_60(input as never) },
  { slug: "thermal-expansion", title: "Thermal Expansion", discipline: "thermodynamics", execute: (input) => calculateThermalExpansion_61(input as never) },
  { slug: "thin-lens", title: "Thin Lens", discipline: "optics-quantum", execute: (input) => calculateThinLens_62(input as never) },
  { slug: "van-der-waals", title: "Van Der Waals Pressure", discipline: "chemistry", execute: (input) => calculateVanDerWaalsPressure_63(input as never) },
];

export function getSolverBySlug(slug: string): SolverCatalogEntry | undefined {
  return SCIENCE_SOLVER_CATALOG.find((entry) => entry.slug === slug);
}

export function listSolversByDiscipline(
  discipline?: ScienceDiscipline
): SolverCatalogEntry[] {
  if (!discipline) return [...SCIENCE_SOLVER_CATALOG];
  return SCIENCE_SOLVER_CATALOG.filter(
    (entry) => entry.discipline === discipline
  );
}
