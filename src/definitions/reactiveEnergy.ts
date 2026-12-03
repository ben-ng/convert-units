import { Measure, Unit } from './../index.js';
export type ReactiveEnergyUnits = ReactiveEnergySIUnits;
export type ReactiveEnergySystems = 'SI';

export type ReactiveEnergySIUnits =
  'VARh' | 'mVARh' | 'kVARh' | 'MVARh' | 'GVARh';

const SI: Record<ReactiveEnergySIUnits, Unit> = {
  VARh: {
    description: 'volt-ampere reactive hours',
    to_anchor: 1,
  },
  mVARh: {
    description: 'millivolt-ampere reactive hours',
    to_anchor: 1e-3,
  },
  kVARh: {
    description: 'kilovolt-ampere reactive hours',
    to_anchor: 1e3,
  },
  MVARh: {
    description: 'megavolt-ampere reactive hours',
    to_anchor: 1e6,
  },
  GVARh: {
    description: 'gigavolt-ampere reactive hours',
    to_anchor: 1e9,
  },
};

const measure: Measure<ReactiveEnergySystems, ReactiveEnergyUnits> = {
  systems: {
    SI,
  },
};

export default measure;
