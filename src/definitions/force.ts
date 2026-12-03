import { Measure, Unit } from './../index.js';
export type ForceUnits = ForceSIUnits;
export type ForceSystems = 'SI';

export type ForceSIUnits = 'N' | 'kN' | 'lbf' | 'kgf';

const SI: Record<ForceSIUnits, Unit> = {
  N: {
    description: 'Newton',
    to_anchor: 1,
  },
  kN: {
    description: 'Kilonewton',
    to_anchor: 1000,
  },
  lbf: {
    description: 'Pound-force',
    to_anchor: 4.4482216152605, // 0.45359237 kg × 9.80665 m/s²
  },
  kgf: {
    description: 'Kilogram-force',
    to_anchor: 9.80665,
  },
};

const measure: Measure<ForceSystems, ForceUnits> = {
  systems: {
    SI,
  },
};

export default measure;
