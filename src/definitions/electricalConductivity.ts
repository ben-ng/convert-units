import { Measure, Unit } from './../index.js';
export type ElectricalConductivityUnits = ElectricalConductivitySIUnits;
export type ElectricalConductivitySystems = 'SI';

export type ElectricalConductivitySIUnits =
  | 'S/m'
  | 'dS/m'
  | 'mS/m'
  | 'μS/m'
  | 'nS/m'
  | 'pS/m'
  | 'S/cm'
  | 'dS/cm'
  | 'mS/cm'
  | 'μS/cm'
  | 'nS/cm'
  | 'pS/cm';

const SI: Record<ElectricalConductivitySIUnits, Unit> = {
  'S/m': {
    description: 'siemens per meter',
    to_anchor: 1,
  },
  'dS/m': {
    description: 'decisiemens per meter',
    to_anchor: 0.1, // 1 dS/m = 0.1 S/m
  },
  'mS/m': {
    description: 'millisiemens per meter',
    to_anchor: 0.001, // 1 mS/m = 0.001 S/m
  },
  'μS/m': {
    description: 'microsiemens per meter',
    to_anchor: 0.000001, // 1 μS/m = 0.000001 S/m
  },
  'nS/m': {
    description: 'nanosiemens per meter',
    to_anchor: 0.000000001, // 1 nS/m = 1e-9 S/m
  },
  'pS/m': {
    description: 'picosiemens per meter',
    to_anchor: 0.000000000001, // 1 pS/m = 1e-12 S/m
  },
  'S/cm': {
    description: 'siemens per centimeter',
    to_anchor: 100, // 1 S/cm = 100 S/m
  },
  'dS/cm': {
    description: 'decisiemens per centimeter',
    to_anchor: 10, // 1 dS/cm = 10 S/m
  },
  'mS/cm': {
    description: 'millisiemens per centimeter',
    to_anchor: 0.1, // 1 mS/cm = 0.1 S/m
  },
  'μS/cm': {
    description: 'microsiemens per centimeter',
    to_anchor: 0.0001, // 1 μS/cm = 0.0001 S/m
  },
  'nS/cm': {
    description: 'nanosiemens per centimeter',
    to_anchor: 0.0000001, // 1 nS/cm = 1e-7 S/m
  },
  'pS/cm': {
    description: 'picosiemens per centimeter',
    to_anchor: 0.0000000001, // 1 pS/cm = 1e-10 S/m
  },
};

const measure: Measure<
  ElectricalConductivitySystems,
  ElectricalConductivityUnits
> = {
  systems: {
    SI,
  },
};

export default measure;
