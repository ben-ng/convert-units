import { Measure, Unit } from './../index.js';
export type IlluminanceUnits =
  IlluminanceMetricUnits | IlluminanceImperialUnits;
export type IlluminanceSystems = 'metric' | 'imperial';

export type IlluminanceMetricUnits = 'lx';
export type IlluminanceImperialUnits = 'ft-cd';

const metric: Record<IlluminanceMetricUnits, Unit> = {
  lx: {
    description: 'lux',
    to_anchor: 1,
  },
};

const imperial: Record<IlluminanceImperialUnits, Unit> = {
  'ft-cd': {
    description: 'foot-candles',
    to_anchor: 1,
  },
};

const measure: Measure<IlluminanceSystems, IlluminanceUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 10.76391,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 10.76391,
      },
    },
  },
};

export default measure;
