import { Measure, Unit } from './../index.js';
export type PowerUnits = PowerMetricUnits | PowerImperialUnits;
export type PowerSystems = 'metric' | 'imperial';

export type PowerMetricUnits = 'W' | 'mW' | 'kW' | 'MW' | 'GW' | 'PS';
export type PowerImperialUnits = 'Btu/s' | 'ft-lb/s' | 'hp';

const metric: Record<PowerMetricUnits, Unit> = {
  W: {
    name: {
      singular: 'Watt',
      plural: 'Watts',
    },
    to_anchor: 1,
  },
  mW: {
    name: {
      singular: 'Milliwatt',
      plural: 'Milliwatts',
    },
    to_anchor: 1e-3,
  },
  kW: {
    name: {
      singular: 'Kilowatt',
      plural: 'Kilowatts',
    },
    to_anchor: 1e3,
  },
  MW: {
    name: {
      singular: 'Megawatt',
      plural: 'Megawatts',
    },
    to_anchor: 1e6,
  },
  GW: {
    name: {
      singular: 'Gigawatt',
      plural: 'Gigawatts',
    },
    to_anchor: 1e9,
  },
  PS: {
    name: {
      singular: 'Horsepower (metric)',
      plural: 'Horsepower (metric)',
    },
    to_anchor: 735.49875,
  },
};

const imperial: Record<PowerImperialUnits, Unit> = {
  'Btu/s': {
    name: {
      singular: 'British thermal unit per second',
      plural: 'British thermal units per second',
    },
    to_anchor: {
      numerator: 1055.05585262, // 1 Btu (IT) in J
      denominator: 1.3558179483314003, // 1 ft-lb in J
    },
  },
  'ft-lb/s': {
    name: {
      singular: 'Foot-pound per second',
      plural: 'Foot-pounds per second',
    },
    to_anchor: 1,
  },
  hp: {
    name: {
      singular: 'Horsepower (British)',
      plural: 'Horsepower (British)',
    },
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
        ratio: {
          numerator: 1,
          denominator: 1.3558179483314003,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 1.3558179483314003, // 4.4482216152605 N × 0.3048 m
      },
    },
  },
};

export default measure;
