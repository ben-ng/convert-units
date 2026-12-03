import { Measure, Unit } from './../index.js';
export type PartsPerUnits = PartsPerSIUnits;
export type PartsPerSystems = 'SI';

export type PartsPerSIUnits = 'ppm' | 'ppb' | 'ppt' | 'ppq';

const SI: Record<PartsPerSIUnits, Unit> = {
  ppm: {
    description: 'Part per million',
    to_anchor: 1,
  },
  ppb: {
    description: 'Part per billion',
    to_anchor: 1e-3,
  },
  ppt: {
    description: 'Part per trillion',
    to_anchor: 1e-6,
  },
  ppq: {
    description: 'Part per quadrillion',
    to_anchor: 1e-9,
  },
};

const measure: Measure<PartsPerSystems, PartsPerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
