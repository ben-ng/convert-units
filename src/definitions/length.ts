import { Measure, Unit } from './../index.js';
export type LengthUnits = LengthMetricUnits | LengthImperialUnits;
export type LengthSystems = 'metric' | 'imperial';

export type LengthMetricUnits = 'nm' | 'μm' | 'mm' | 'cm' | 'dm' | 'm' | 'km';
export type LengthImperialUnits =
  'mil' | 'in' | 'yd' | 'ft-us' | 'ft' | 'fathom' | 'mi' | 'nMi';

const metric: Record<LengthMetricUnits, Unit> = {
  nm: {
    description: 'nanometers',
    to_anchor: 1e-9,
  },
  μm: {
    description: 'micrometers',
    to_anchor: 1e-6,
  },
  mm: {
    description: 'millimeters',
    to_anchor: 1e-3,
  },
  cm: {
    description: 'centimeters',
    to_anchor: 1e-2,
  },
  dm: {
    description: 'decimeters',
    to_anchor: 1e-1,
  },
  m: {
    description: 'meters',
    to_anchor: 1,
  },
  km: {
    description: 'kilometers',
    to_anchor: 1e3,
  },
};

const imperial: Record<LengthImperialUnits, Unit> = {
  mil: {
    description: 'mils',
    to_anchor: {
      numerator: 1,
      denominator: 12000,
    },
  },
  in: {
    description: 'inches',
    to_anchor: {
      numerator: 1,
      denominator: 12,
    },
  },
  yd: {
    description: 'yards',
    to_anchor: 3,
  },
  'ft-us': {
    description: 'US survey feet',
    to_anchor: 1.000002,
  },
  ft: {
    description: 'feet',
    to_anchor: 1,
  },
  fathom: {
    description: 'fathoms',
    to_anchor: 6,
  },
  mi: {
    description: 'miles',
    to_anchor: 5280,
  },
  nMi: {
    description: 'nautical miles',
    to_anchor: {
      numerator: 1852,
      denominator: 0.3048,
    },
  },
};

const measure: Measure<LengthSystems, LengthUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 0.3048,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 0.3048,
      },
    },
  },
};

export default measure;
