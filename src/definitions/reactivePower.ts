import { Measure, Unit } from './../index.js';
export type ReactivePowerUnits = ReactivePowerSIUnits;
export type ReactivePowerSystems = 'SI';

export type ReactivePowerSIUnits = 'VAR' | 'mVAR' | 'kVAR' | 'MVAR' | 'GVAR';

const SI: Record<ReactivePowerSIUnits, Unit> = {
  VAR: {
    description: 'Volt-Ampere Reactive',
    to_anchor: 1,
  },
  mVAR: {
    description: 'Millivolt-Ampere Reactive',
    to_anchor: 1e-3,
  },
  kVAR: {
    description: 'Kilovolt-Ampere Reactive',
    to_anchor: 1e3,
  },
  MVAR: {
    description: 'Megavolt-Ampere Reactive',
    to_anchor: 1e6,
  },
  GVAR: {
    description: 'Gigavolt-Ampere Reactive',
    to_anchor: 1e9,
  },
};

const measure: Measure<ReactivePowerSystems, ReactivePowerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
