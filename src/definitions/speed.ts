import { Measure, Unit } from './../index.js';
export type SpeedUnits = SpeedMetricUnits | SpeedImperialUnits;
export type SpeedSystems = 'metric' | 'imperial';

export type SpeedMetricUnits = 'm/s' | 'km/h' | 'mm/h';
export type SpeedImperialUnits = 'mph' | 'knot' | 'ft/s' | 'ft/min' | 'in/h';

const metric: Record<SpeedMetricUnits, Unit> = {
  'm/s': {
    description: 'meters per second',
    to_anchor: 3.6,
  },
  'km/h': {
    description: 'kilometers per hour',
    to_anchor: 1,
  },
  'mm/h': {
    description: 'millimeters per hour',
    to_anchor: 1e-6,
  },
};

const imperial: Record<SpeedImperialUnits, Unit> = {
  mph: {
    description: 'miles per hour',
    to_anchor: 1,
  },
  knot: {
    description: 'knots',
    to_anchor: 1852 / 1609.344,
  },
  'ft/s': {
    description: 'feet per second',
    to_anchor: 3600 / 5280,
  },
  'ft/min': {
    description: 'feet per minute',
    to_anchor: 60 / 5280,
  },
  'in/h': {
    description: 'inches per hour',
    to_anchor: 1 / 63360,
  },
};

const measure: Measure<SpeedSystems, SpeedUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 1.609344,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 1.609344,
      },
    },
  },
};

export default measure;
