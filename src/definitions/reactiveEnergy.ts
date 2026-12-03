import { Measure, Unit } from './../index.js';
export type ReactiveEnergyUnits = ReactiveEnergySIUnits;
export type ReactiveEnergySystems = 'SI';

export type ReactiveEnergySIUnits =
  'VARh' | 'mVARh' | 'kVARh' | 'MVARh' | 'GVARh';

const SI: Record<ReactiveEnergySIUnits, Unit> = {
  VARh: {
    description: 'Volt-Ampere Reactive Hour',
    to_anchor: 1,
  },
  mVARh: {
    description: 'Millivolt-Ampere Reactive Hour',
    to_anchor: 1e-3,
  },
  kVARh: {
    description: 'Kilovolt-Ampere Reactive Hour',
    to_anchor: 1e3,
  },
  MVARh: {
    description: 'Megavolt-Ampere Reactive Hour',
    to_anchor: 1e6,
  },
  GVARh: {
    description: 'Gigavolt-Ampere Reactive Hour',
    to_anchor: 1e9,
  },
};

const measure: Measure<ReactiveEnergySystems, ReactiveEnergyUnits> = {
  systems: {
    SI,
  },
};

export default measure;
