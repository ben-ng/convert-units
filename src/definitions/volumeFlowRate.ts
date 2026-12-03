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
    description: 'cubic millimeters per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  'cm3/s': {
    description: 'cubic centimeters per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  'dm3/s': {
    description: 'cubic decimeters per second',
    to_anchor: 1,
  },
  'dm3/min': {
    description: 'cubic decimeters per minute',
    to_anchor: 1 / 60,
  },
  'dm3/h': {
    description: 'cubic decimeters per hour',
    to_anchor: 1 / 3600,
  },
  'dm3/d': {
    description: 'cubic decimeters per day',
    to_anchor: 1 / 86400,
  },
  'dm3/a': {
    description: 'cubic decimeters per year',
    to_anchor: 1 / 31557600,
  },
  'ml/s': {
    description: 'milliliters per second',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  'cl/s': {
    description: 'centiliters per second',
    to_anchor: {
      numerator: 1,
      denominator: 100,
    },
  },
  'dl/s': {
    description: 'deciliters per second',
    to_anchor: {
      numerator: 1,
      denominator: 10,
    },
  },
  'l/s': {
    description: 'liters per second',
    to_anchor: 1,
  },
  'l/min': {
    description: 'liters per minute',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  'l/h': {
    description: 'liters per hour',
    to_anchor: {
      numerator: 1,
      denominator: 3.6e3,
    },
  },
  'l/d': {
    description: 'liters per day',
    to_anchor: 1 / 86400,
  },
  'l/a': {
    description: 'liters per year',
    to_anchor: 1 / 31557600,
  },
  'kl/s': {
    description: 'kiloliters per second',
    to_anchor: 1e3,
  },
  'kl/min': {
    description: 'kiloliters per minute',
    to_anchor: {
      numerator: 50,
      denominator: 3,
    },
  },
  'kl/h': {
    description: 'kiloliters per hour',
    to_anchor: {
      numerator: 5,
      denominator: 18,
    },
  },
  'm3/s': {
    description: 'cubic meters per second',
    to_anchor: 1e3,
  },
  'm3/min': {
    description: 'cubic meters per minute',
    to_anchor: {
      numerator: 50,
      denominator: 3,
    },
  },
  'm3/h': {
    description: 'cubic meters per hour',
    to_anchor: {
      numerator: 5,
      denominator: 18,
    },
  },
  'm3/d': {
    description: 'cubic meters per day',
    to_anchor: 5 / 432,
  },
  'm3/a': {
    description: 'cubic meters per year',
    to_anchor: 5 / 157788,
  },
  'km3/s': {
    description: 'cubic kilometers per second',
    to_anchor: 1e12,
  },
};

const imperial: Record<VolumeFlowRateImperialUnits, Unit> = {
  'tsp/s': {
    description: 'teaspoons per second',
    to_anchor: {
      numerator: 1,
      denominator: 6,
    },
  },
  'Tbs/s': {
    description: 'tablespoons per second',
    to_anchor: {
      numerator: 1,
      denominator: 2,
    },
  },
  'in3/s': {
    description: 'cubic inches per second',
    to_anchor: 0.5541125541125541,
  },
  'in3/min': {
    description: 'cubic inches per minute',
    to_anchor: {
      numerator: 0.5541125541125541,
      denominator: 60,
    },
  },
  'in3/h': {
    description: 'cubic inches per hour',
    to_anchor: {
      numerator: 0.5541125541125541,
      denominator: 3.6e3,
    },
  },
  'fl-oz/s': {
    description: 'fluid ounces per second',
    to_anchor: 1,
  },
  'fl-oz/min': {
    description: 'fluid ounces per minute',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  'fl-oz/h': {
    description: 'fluid ounces per hour',
    to_anchor: {
      numerator: 1,
      denominator: 3.6e3,
    },
  },
  'cup/s': {
    description: 'cups per second',
    to_anchor: 8,
  },
  'pnt/s': {
    description: 'pints per second',
    to_anchor: 16,
  },
  'pnt/min': {
    description: 'pints per minute',
    to_anchor: {
      numerator: 4,
      denominator: 15,
    },
  },
  'pnt/h': {
    description: 'pints per hour',
    to_anchor: {
      numerator: 1,
      denominator: 225,
    },
  },
  'qt/s': {
    description: 'quarts per second',
    to_anchor: 32,
  },
  'gal/s': {
    description: 'gallons per second',
    to_anchor: 128,
  },
  'gal/min': {
    description: 'gallons per minute',
    to_anchor: {
      numerator: 32,
      denominator: 15,
    },
  },
  'gal/h': {
    description: 'gallons per hour',
    to_anchor: {
      numerator: 8,
      denominator: 225,
    },
  },
  'ft3/s': {
    description: 'cubic feet per second',
    to_anchor: 957.5064935064935,
  },
  'ft3/min': {
    description: 'cubic feet per minute',
    to_anchor: {
      numerator: 957.5064935064935,
      denominator: 60,
    },
  },
  'ft3/h': {
    description: 'cubic feet per hour',
    to_anchor: {
      numerator: 957.5064935064935,
      denominator: 3.6e3,
    },
  },
  'yd3/s': {
    description: 'cubic yards per second',
    to_anchor: 25852.675324675325,
  },
  'yd3/min': {
    description: 'cubic yards per minute',
    to_anchor: {
      numerator: 25852.675324675325,
      denominator: 60,
    },
  },
  'yd3/h': {
    description: 'cubic yards per hour',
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
