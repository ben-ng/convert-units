import { Measure, Unit } from './../index.js';
export type CurrentUnits = CurrentSIUnits;
export type CurrentSystems = 'SI';

export type CurrentSIUnits = 'A' | 'μA' | 'mA' | 'kA' | 'MA';

const SI: Record<CurrentSIUnits, Unit> = {
  A: {
    description: 'Ampere',
    to_anchor: 1,
  },
  μA: {
    description: 'Microampere',
    to_anchor: 1e-6,
  },
  mA: {
    description: 'Milliampere',
    to_anchor: 1e-3,
  },
  kA: {
    description: 'Kiloampere',
    to_anchor: 1e3,
  },
  MA: {
    description: 'Megaampere',
    to_anchor: 1e6,
  },
};

const measure: Measure<CurrentSystems, CurrentUnits> = {
  systems: {
    SI,
  },
};
export default measure;
