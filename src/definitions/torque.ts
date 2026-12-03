import { Measure, Unit } from './../index.js';
export type TorqueUnits = TorqueMetricUnits | TorqueImperialUnits;
export type TorqueSystems = 'metric' | 'imperial';

export type TorqueMetricUnits = 'Nm' | 'cNm' | 'dNm' | 'kgm' | 'kg-cm';
export type TorqueImperialUnits = 'lbf-ft' | 'lbf-in' | 'ozf-in';

const metric: Record<TorqueMetricUnits, Unit> = {
  Nm: {
    description: 'newton-meters',
    to_anchor: 1,
  },
  cNm: {
    description: 'centinewton-meters',
    to_anchor: 1e-2,
  },
  dNm: {
    description: 'decinewton-meters',
    to_anchor: 1e-1,
  },
  kgm: {
    description: 'kilogram-meters',
    to_anchor: 9.80665,
  },
  'kg-cm': {
    description: 'kilogram-centimeters',
    to_anchor: 9.80665e-2,
  },
};

const imperial: Record<TorqueImperialUnits, Unit> = {
  'lbf-ft': {
    description: 'pound-feet',
    to_anchor: 1,
  },
  'lbf-in': {
    description: 'pound-inches',
    to_anchor: 8.333333333333333e-2, // 1 / 12,
  },
  'ozf-in': {
    description: 'ounce-inches',
    to_anchor: 1 / 192,
  },
};

const measure: Measure<TorqueSystems, TorqueUnits> = {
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
