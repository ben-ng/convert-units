import { Measure, Unit } from './../index.js';
export type PowerUnits = PowerMetricUnits | PowerImperialUnits;
export type PowerSystems = 'metric' | 'imperial';

export type PowerMetricUnits = 'W' | 'mW' | 'kW' | 'MW' | 'GW' | 'PS';
export type PowerImperialUnits = 'Btu/s' | 'ft-lb/s' | 'hp';

const metric: Record<PowerMetricUnits, Unit> = {
  W: {
    description: 'Watt',
    to_anchor: 1,
  },
  mW: {
    description: 'Milliwatt',
    to_anchor: 1e-3,
  },
  kW: {
    description: 'Kilowatt',
    to_anchor: 1e3,
  },
  MW: {
    description: 'Megawatt',
    to_anchor: 1e6,
  },
  GW: {
    description: 'Gigawatt',
    to_anchor: 1e9,
  },
  PS: {
    description: 'Horsepower (metric)',
    to_anchor: 735.49875,
  },
};

const imperial: Record<PowerImperialUnits, Unit> = {
  'Btu/s': {
    description: 'British thermal unit per second',
    to_anchor: 778.16937,
  },
  'ft-lb/s': {
    description: 'Foot-pound per second',
    to_anchor: 1,
  },
  hp: {
    description: 'Horsepower (British)',
    to_anchor: 550,
  },
};

const measure: Measure<PowerSystems, PowerUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: 0.737562149,
      },
    },
    imperial: {
      metric: {
        ratio: {
          numerator: 1,
          denominator: 0.737562149,
        },
      },
    },
  },
};

export default measure;
