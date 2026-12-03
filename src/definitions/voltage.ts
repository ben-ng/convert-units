import { Measure, Unit } from './../index.js';
export type VoltageUnits = VoltageSIUnits;
export type VoltageSystems = 'SI';

export type VoltageSIUnits = 'V' | 'μV' | 'mV' | 'kV' | 'MV';

const SI: Record<VoltageSIUnits, Unit> = {
  V: {
    description: 'volts',
    to_anchor: 1,
  },
  μV: {
    description: 'microvolts',
    to_anchor: 1e-6,
  },
  mV: {
    description: 'millivolts',
    to_anchor: 1e-3,
  },
  kV: {
    description: 'kilovolts',
    to_anchor: 1e3,
  },
  MV: {
    description: 'megavolts',
    to_anchor: 1e6,
  },
};

const measure: Measure<VoltageSystems, VoltageUnits> = {
  systems: {
    SI,
  },
};

export default measure;
