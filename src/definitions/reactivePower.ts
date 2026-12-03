import { Measure, Unit } from './../index.js';
export type ReactivePowerUnits = ReactivePowerSIUnits;
export type ReactivePowerSystems = 'SI';

export type ReactivePowerSIUnits = 'VAR' | 'mVAR' | 'kVAR' | 'MVAR' | 'GVAR';

const SI: Record<ReactivePowerSIUnits, Unit> = {
  VAR: {
    description: 'volt-amperes reactive',
    to_anchor: 1,
  },
  mVAR: {
    description: 'millivolt-amperes reactive',
    to_anchor: 1e-3,
  },
  kVAR: {
    description: 'kilovolt-amperes reactive',
    to_anchor: 1e3,
  },
  MVAR: {
    description: 'megavolt-amperes reactive',
    to_anchor: 1e6,
  },
  GVAR: {
    description: 'gigavolt-amperes reactive',
    to_anchor: 1e9,
  },
};

const measure: Measure<ReactivePowerSystems, ReactivePowerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
