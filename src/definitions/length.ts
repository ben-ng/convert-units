import { Measure, Unit } from './../index.js';
export type LengthUnits = LengthMetricUnits | LengthImperialUnits;
export type LengthSystems = 'metric' | 'imperial';

export type LengthMetricUnits = 'nm' | 'μm' | 'mm' | 'cm' | 'dm' | 'm' | 'km';
export type LengthImperialUnits =
  'mil' | 'in' | 'yd' | 'ft-us' | 'ft' | 'fathom' | 'mi' | 'nMi';

const metric: Record<LengthMetricUnits, Unit> = {
  nm: {
    description: 'Nanometer',
    to_anchor: 1e-9,
  },
  μm: {
    description: 'Micrometer',
    to_anchor: 1e-6,
  },
  mm: {
    description: 'Millimeter',
    to_anchor: 1e-3,
  },
  cm: {
    description: 'Centimeter',
    to_anchor: 1e-2,
  },
  dm: {
    description: 'Decimeter',
    to_anchor: 1e-1,
  },
  m: {
    description: 'Meter',
    to_anchor: 1,
  },
  km: {
    description: 'Kilometer',
    to_anchor: 1e3,
  },
};

const imperial: Record<LengthImperialUnits, Unit> = {
  mil: {
    description: 'Mil',
    to_anchor: {
      numerator: 1,
      denominator: 12000,
    },
  },
  in: {
    description: 'Inch',
    to_anchor: {
      numerator: 1,
      denominator: 12,
    },
  },
  yd: {
    description: 'Yard',
    to_anchor: 3,
  },
  'ft-us': {
    description: 'US Survey Foot',
    to_anchor: 1.000002,
  },
  ft: {
    description: 'Foot',
    to_anchor: 1,
  },
  fathom: {
    description: 'Fathom',
    to_anchor: 6,
  },
  mi: {
    description: 'Mile',
    to_anchor: 5280,
  },
  nMi: {
    description: 'Nautical Mile',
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
