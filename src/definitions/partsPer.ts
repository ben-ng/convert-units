import { Measure, Unit } from './../index.js';
export type PartsPerUnits = PartsPerSIUnits;
export type PartsPerSystems = 'SI';

export type PartsPerSIUnits = 'ppm' | 'ppb' | 'ppt' | 'ppq';

const SI: Record<PartsPerSIUnits, Unit> = {
  ppm: {
    description: 'parts per million',
    to_anchor: 1,
  },
  ppb: {
    description: 'parts per billion',
    to_anchor: 1e-3,
  },
  ppt: {
    description: 'parts per trillion',
    to_anchor: 1e-6,
  },
  ppq: {
    description: 'parts per quadrillion',
    to_anchor: 1e-9,
  },
};

const measure: Measure<PartsPerSystems, PartsPerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
