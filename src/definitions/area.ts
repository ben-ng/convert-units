import { Measure, Unit } from './../index.js';
export type AreaUnits = AreaMetricUnits | AreaImperialUnits;
export type AreaSystems = 'metric' | 'imperial';

export type AreaMetricUnits =
  'nm2' | 'μm2' | 'mm2' | 'cm2' | 'dm2' | 'm2' | 'a' | 'ha' | 'km2';
export type AreaImperialUnits = 'in2' | 'yd2' | 'ft2' | 'ac' | 'mi2';

const metric: Record<AreaMetricUnits, Unit> = {
  nm2: {
    description: 'square nanometers',
    to_anchor: 1e-18,
  },
  μm2: {
    description: 'square micrometers',
    to_anchor: 1e-12,
  },
  mm2: {
    description: 'square millimeters',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  cm2: {
    description: 'square centimeters',
    to_anchor: {
      numerator: 1,
      denominator: 1e4,
    },
  },
  dm2: {
    description: 'square decimeters',
    to_anchor: {
      numerator: 1,
      denominator: 100,
    },
  },
  m2: {
    description: 'square meters',
    to_anchor: 1,
  },
  a: {
    description: 'ares',
    to_anchor: 100,
  },
  ha: {
    description: 'hectares',
    to_anchor: 1e4,
  },
  km2: {
    description: 'square kilometers',
    to_anchor: 1e6,
  },
};

const imperial: Record<AreaImperialUnits, Unit> = {
  in2: {
    description: 'square inches',
    to_anchor: {
      numerator: 1,
      denominator: 144,
    },
  },
  yd2: {
    description: 'square yards',
    to_anchor: 9,
  },
  ft2: {
    description: 'square feet',
    to_anchor: 1,
  },
  ac: {
    description: 'acres',
    to_anchor: 43560,
  },
  mi2: {
    description: 'square miles',
    to_anchor: 27878400,
  },
};

const measure: Measure<AreaSystems, AreaUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 0.09290304,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 0.09290304,
      },
    },
  },
};

export default measure;
