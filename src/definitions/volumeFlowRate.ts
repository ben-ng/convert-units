import { Measure, Unit } from './../index.js';
export type VolumeFlowRateUnits =
  VolumeFlowRateMetricUnits | VolumeFlowRateImperialUnits;
export type VolumeFlowRateSystems = 'metric' | 'imperial';

export type VolumeFlowRateMetricUnits =
  | 'mm3/s'
  | 'cm3/s'
  | 'dm3/s'
  | 'dm3/min'
  | 'dm3/h'
  | 'dm3/d'
  | 'dm3/a'
  | 'ml/s'
  | 'cl/s'
  | 'dl/s'
  | 'l/s'
  | 'l/min'
  | 'l/h'
  | 'l/d'
  | 'l/a'
  | 'kl/s'
  | 'kl/min'
  | 'kl/h'
  | 'm3/s'
  | 'm3/min'
  | 'm3/h'
  | 'm3/d'
  | 'm3/a'
  | 'km3/s';

export type VolumeFlowRateImperialUnits =
  | 'tsp/s'
  | 'Tbs/s'
  | 'in3/s'
  | 'in3/min'
  | 'in3/h'
  | 'fl-oz/s'
  | 'fl-oz/min'
  | 'fl-oz/h'
  | 'cup/s'
  | 'pnt/s'
  | 'pnt/min'
  | 'pnt/h'
  | 'qt/s'
  | 'gal/s'
  | 'gal/min'
  | 'gal/h'
  | 'ft3/s'
  | 'ft3/min'
  | 'ft3/h'
  | 'yd3/s'
  | 'yd3/min'
  | 'yd3/h';

const metric: Record<VolumeFlowRateMetricUnits, Unit> = {
  'mm3/s': {
    description: 'Cubic Millimeter per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  'cm3/s': {
    description: 'Cubic Centimeter per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  'dm3/s': {
    description: 'Cubic Decimeter per second',
    to_anchor: 1,
  },
  'dm3/min': {
    description: 'Cubic Decimeter per minute',
    to_anchor: 1 / 60,
  },
  'dm3/h': {
    description: 'Cubic Decimeter per hour',
    to_anchor: 1 / 3600,
  },
  'dm3/d': {
    description: 'Cubic Decimeter per day',
    to_anchor: 1 / 86400,
  },
  'dm3/a': {
    description: 'Cubic Decimeter per year',
    to_anchor: 1 / 31557600,
  },
  'ml/s': {
    description: 'Milliliter per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  'cl/s': {
    description: 'Centiliter per second',
    to_anchor: {
      numerator: 1,
      denominator: 100,
    },
  },
  'dl/s': {
    description: 'Deciliter per second',
    to_anchor: {
      numerator: 1,
      denominator: 10,
    },
  },
  'l/s': {
    description: 'Liter per second',
    to_anchor: 1,
  },
  'l/min': {
    description: 'Liter per minute',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  'l/h': {
    description: 'Liter per hour',
    to_anchor: {
      numerator: 1,
      denominator: 3.6e3,
    },
  },
  'l/d': {
    description: 'Liter per day',
    to_anchor: 1 / 86400,
  },
  'l/a': {
    description: 'Liter per year',
    to_anchor: 1 / 31557600,
  },
  'kl/s': {
    description: 'Kiloliter per second',
    to_anchor: 1e3,
  },
  'kl/min': {
    description: 'Kiloliter per minute',
    to_anchor: {
      numerator: 50,
      denominator: 3,
    },
  },
  'kl/h': {
    description: 'Kiloliter per hour',
    to_anchor: {
      numerator: 5,
      denominator: 18,
    },
  },
  'm3/s': {
    description: 'Cubic meter per second',
    to_anchor: 1e3,
  },
  'm3/min': {
    description: 'Cubic meter per minute',
    to_anchor: {
      numerator: 50,
      denominator: 3,
    },
  },
  'm3/h': {
    description: 'Cubic meter per hour',
    to_anchor: {
      numerator: 5,
      denominator: 18,
    },
  },
  'm3/d': {
    description: 'Cubic meter per day',
    to_anchor: 5 / 432,
  },
  'm3/a': {
    description: 'Cubic meter per year',
    to_anchor: 5 / 157788,
  },
  'km3/s': {
    description: 'Cubic kilometer per second',
    to_anchor: 1e12,
  },
};

const imperial: Record<VolumeFlowRateImperialUnits, Unit> = {
  'tsp/s': {
    description: 'Teaspoon per second',
    to_anchor: {
      numerator: 1,
      denominator: 6,
    },
  },
  'Tbs/s': {
    description: 'Tablespoon per second',
    to_anchor: {
      numerator: 1,
      denominator: 2,
    },
  },
  'in3/s': {
    description: 'Cubic inch per second',
    to_anchor: 0.5541125541125541,
  },
  'in3/min': {
    description: 'Cubic inch per minute',
    to_anchor: {
      numerator: 0.5541125541125541,
      denominator: 60,
    },
  },
  'in3/h': {
    description: 'Cubic inch per hour',
    to_anchor: {
      numerator: 0.5541125541125541,
      denominator: 3.6e3,
    },
  },
  'fl-oz/s': {
    description: 'Fluid Ounce per second',
    to_anchor: 1,
  },
  'fl-oz/min': {
    description: 'Fluid Ounce per minute',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  'fl-oz/h': {
    description: 'Fluid Ounce per hour',
    to_anchor: {
      numerator: 1,
      denominator: 3.6e3,
    },
  },
  'cup/s': {
    description: 'Cup per second',
    to_anchor: 8,
  },
  'pnt/s': {
    description: 'Pint per second',
    to_anchor: 16,
  },
  'pnt/min': {
    description: 'Pint per minute',
    to_anchor: {
      numerator: 4,
      denominator: 15,
    },
  },
  'pnt/h': {
    description: 'Pint per hour',
    to_anchor: {
      numerator: 1,
      denominator: 225,
    },
  },
  'qt/s': {
    description: 'Quart per second',
    to_anchor: 32,
  },
  'gal/s': {
    description: 'Gallon per second',
    to_anchor: 128,
  },
  'gal/min': {
    description: 'Gallon per minute',
    to_anchor: {
      numerator: 32,
      denominator: 15,
    },
  },
  'gal/h': {
    description: 'Gallon per hour',
    to_anchor: {
      numerator: 8,
      denominator: 225,
    },
  },
  'ft3/s': {
    description: 'Cubic foot per second',
    to_anchor: 957.5064935064935,
  },
  'ft3/min': {
    description: 'Cubic foot per minute',
    to_anchor: {
      numerator: 957.5064935064935,
      denominator: 60,
    },
  },
  'ft3/h': {
    description: 'Cubic foot per hour',
    to_anchor: {
      numerator: 957.5064935064935,
      denominator: 3.6e3,
    },
  },
  'yd3/s': {
    description: 'Cubic yard per second',
    to_anchor: 25852.675324675325,
  },
  'yd3/min': {
    description: 'Cubic yard per minute',
    to_anchor: {
      numerator: 25852.675324675325,
      denominator: 60,
    },
  },
  'yd3/h': {
    description: 'Cubic yard per hour',
    to_anchor: {
      numerator: 25852.675324675325,
      denominator: 3.6e3,
    },
  },
};

const measure: Measure<VolumeFlowRateSystems, VolumeFlowRateUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 0.0295735295625,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 0.0295735295625,
      },
    },
  },
};

export default measure;
