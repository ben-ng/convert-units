import { Measure, Unit } from './../index.js';

export type MassConcentrationUnits = MassConcentrationSIUnits;
export type MassConcentrationSystems = 'SI';

export type MassConcentrationSIUnits =
  | 'mg/L'
  | 'g/L'
  | 'μg/L'
  | 'kg/m3'
  | 'g/mL'
  | 'mg/mL';

const SI: Record<MassConcentrationSIUnits, Unit> = {
  'mg/L': {
    description: 'Milligram per liter',
    to_anchor: 1, // Base unit
  },
  'g/L': {
    description: 'Gram per liter',
    to_anchor: 1000, // 1 g/L = 1000 mg/L
  },
  'μg/L': {
    description: 'Microgram per liter',
    to_anchor: 0.001, // 1 μg/L = 0.001 mg/L
  },
  'kg/m3': {
    description: 'Kilogram per cubic meter',
    to_anchor: 1000, // 1 kg/m3 = 1 g/L = 1000 mg/L
  },
  'g/mL': {
    description: 'Gram per milliliter',
    to_anchor: 1000000, // 1 g/mL = 1000 g/L = 1,000,000 mg/L
  },
  'mg/mL': {
    description: 'Milligram per milliliter',
    to_anchor: 1000, // 1 mg/mL = 1000 mg/L
  },
};

const measure: Measure<MassConcentrationSystems, MassConcentrationUnits> = {
  systems: {
    SI,
  },
};

export default measure;
