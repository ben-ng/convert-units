import { Measure, Unit } from './../index.js';
export type VoltageUnits = VoltageSIUnits;
export type VoltageSystems = 'SI';

export type VoltageSIUnits = 'V' | 'μV' | 'mV' | 'kV' | 'MV';

const SI: Record<VoltageSIUnits, Unit> = {
  V: {
    description: 'Volt',
    to_anchor: 1,
  },
  μV: {
    description: 'Microvolt',
    to_anchor: 1e-6,
  },
  mV: {
    description: 'Millivolt',
    to_anchor: 1e-3,
  },
  kV: {
    description: 'Kilovolt',
    to_anchor: 1e3,
  },
  MV: {
    description: 'Megavolt',
    to_anchor: 1e6,
  },
};

const measure: Measure<VoltageSystems, VoltageUnits> = {
  systems: {
    SI,
  },
};

export default measure;
