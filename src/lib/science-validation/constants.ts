export interface ScientificConstant {
  symbol: string;
  name: string;
  value: number;
  unit: string;
  source: string;
}

export const SCIENTIFIC_CONSTANTS = {
  speedOfLightInVacuum: {
    symbol: "c",
    name: "Speed of light in vacuum",
    value: 299792458,
    unit: "m/s",
    source: "SI exact definition (CODATA)",
  },
  gravitationalConstant: {
    symbol: "G",
    name: "Newtonian constant of gravitation",
    value: 6.6743e-11,
    unit: "m^3 kg^-1 s^-2",
    source: "CODATA recommended value",
  },
  planckConstant: {
    symbol: "h",
    name: "Planck constant",
    value: 6.62607015e-34,
    unit: "J s",
    source: "SI exact definition (CODATA)",
  },
  boltzmannConstant: {
    symbol: "k_B",
    name: "Boltzmann constant",
    value: 1.380649e-23,
    unit: "J/K",
    source: "SI exact definition (CODATA)",
  },
  avogadroConstant: {
    symbol: "N_A",
    name: "Avogadro constant",
    value: 6.02214076e23,
    unit: "mol^-1",
    source: "SI exact definition (CODATA)",
  },
  molarGasConstant: {
    symbol: "R",
    name: "Molar gas constant",
    value: 8.314462618,
    unit: "J/(mol K)",
    source: "SI exact relation R = N_A * k_B",
  },
} as const satisfies Record<string, ScientificConstant>;
