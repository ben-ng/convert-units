import { Measure, Unit } from './../index.js';
export type CurrentUnits = CurrentSIUnits;
export type CurrentSystems = 'SI';

export type CurrentSIUnits = 'A' | 'μA' | 'mA' | 'kA' | 'MA';

const SI: Record<CurrentSIUnits, Unit> = {
  A: {
    description: 'amperes',
    to_anchor: 1,
  },
  μA: {
    description: 'microamperes',
    to_anchor: 1e-6,
  },
  mA: {
    description: 'milliamperes',
    to_anchor: 1e-3,
  },
  kA: {
    description: 'kiloamperes',
    to_anchor: 1e3,
  },
  MA: {
    description: 'megaamperes',
    to_anchor: 1e6,
  },
};

const measure: Measure<CurrentSystems, CurrentUnits> = {
  systems: {
    SI,
  },
};
export default measure;
