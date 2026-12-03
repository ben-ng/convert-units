import { Measure, Unit } from './../index.js';
export type PaceUnits = PaceMetricUnits | PaceImperialUnits;
export type PaceSystems = 'metric' | 'imperial';

export type PaceMetricUnits = 'min/km' | 's/m';
export type PaceImperialUnits = 'min/mi' | 's/ft';

const metric: Record<PaceMetricUnits, Unit> = {
  'min/km': {
    description: 'minutes per kilometer',
    to_anchor: 0.06,
  },
  's/m': {
    description: 'seconds per meter',
    to_anchor: 1,
  },
};

const imperial: Record<PaceImperialUnits, Unit> = {
  'min/mi': {
    description: 'minutes per mile',
    to_anchor: 60 / 5280,
  },
  's/ft': {
    description: 'seconds per foot',
    to_anchor: 1,
  },
};

const measure: Measure<PaceSystems, PaceUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: 0.3048,
      },
    },
    imperial: {
      metric: {
        ratio: {
          numerator: 1,
          denominator: 0.3048,
        },
      },
    },
  },
};

export default measure;
