import { Measure, Unit } from './../index.js';
export type FrequencyUnits = FrequencySIUnits;
export type FrequencySystems = 'SI';

export type FrequencySIUnits =
  'mHz' | 'Hz' | 'kHz' | 'MHz' | 'GHz' | 'THz' | 'rpm' | 'deg/s' | 'rad/s';

const SI: Record<FrequencySIUnits, Unit> = {
  mHz: {
    description: 'millihertz',
    to_anchor: {
      numerator: 1,
      denominator: 1000,
    },
  },
  Hz: {
    description: 'hertz',
    to_anchor: 1,
  },
  kHz: {
    description: 'kilohertz',
    to_anchor: 1000,
  },
  MHz: {
    description: 'megahertz',
    to_anchor: 1e6,
  },
  GHz: {
    description: 'gigahertz',
    to_anchor: 1e9,
  },
  THz: {
    description: 'terahertz',
    to_anchor: 1e12,
  },
  rpm: {
    description: 'revolutions per minute',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  'deg/s': {
    description: 'degrees per second',
    to_anchor: {
      numerator: 1,
      denominator: 360,
    },
  },
  'rad/s': {
    description: 'radians per second',
    to_anchor: {
      numerator: 1,
      denominator: 6.283185307179586, // Math.PI * 2
    },
  },
};

const measure: Measure<FrequencySystems, FrequencyUnits> = {
  systems: {
    SI,
  },
};

export default measure;
