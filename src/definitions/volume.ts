import { Measure, Unit } from './../index.js';
export type VolumeUnits = VolumeMetricUnits | VolumeImperialUnits;
export type VolumeSystems = 'metric' | 'imperial';

export type VolumeMetricUnits =
  | 'mm3'
  | 'cm3'
  | 'dm3'
  | 'ml'
  | 'l'
  | 'kl'
  | 'Ml'
  | 'Gl'
  | 'm3'
  | 'km3'
  | 'cl'
  | 'dl'
  | 'krm'
  | 'tsk'
  | 'msk'
  | 'kkp'
  | 'glas'
  | 'kanna';

export type VolumeImperialUnits =
  | 'tsp'
  | 'Tbs'
  | 'in3'
  | 'fl-oz'
  | 'cup'
  | 'pnt'
  | 'qt'
  | 'gal'
  | 'ft3'
  | 'yd3';

const metric: Record<VolumeMetricUnits, Unit> = {
  mm3: {
    description: 'Cubic Millimeter',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  cm3: {
    description: 'Cubic Centimeter',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  dm3: {
    description: 'Cubic Decimeter',
    to_anchor: 1,
  },
  ml: {
    description: 'Milliliter',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  cl: {
    description: 'Centiliter',
    to_anchor: {
      numerator: 1,
      denominator: 100,
    },
  },
  dl: {
    description: 'Deciliter',
    to_anchor: {
      numerator: 1,
      denominator: 10,
    },
  },
  l: {
    description: 'Liter',
    to_anchor: 1,
  },
  kl: {
    description: 'Kiloliter',
    to_anchor: 1e3,
  },
  Ml: {
    description: 'Megaliter',
    to_anchor: 1e6,
  },
  Gl: {
    description: 'Gigaliter',
    to_anchor: 1e9,
  },
  m3: {
    description: 'Cubic meter',
    to_anchor: 1e3,
  },
  km3: {
    description: 'Cubic kilometer',
    to_anchor: 1e12,
  },

  // Swedish units
  krm: {
    description: 'Kryddmått',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  tsk: {
    description: 'Tesked',
    to_anchor: {
      numerator: 5,
      denominator: 1e3,
    },
  },
  msk: {
    description: 'Matsked',
    to_anchor: {
      numerator: 15,
      denominator: 1e3,
    },
  },
  kkp: {
    description: 'Kaffekopp',
    to_anchor: {
      numerator: 150,
      denominator: 1e3,
    },
  },
  glas: {
    description: 'Glas',
    to_anchor: {
      numerator: 200,
      denominator: 1e3,
    },
  },
  kanna: {
    description: 'Kanna',
    to_anchor: 2.617,
  },
};

const imperial: Record<VolumeImperialUnits, Unit> = {
  tsp: {
    description: 'Teaspoon',
    to_anchor: {
      numerator: 1,
      denominator: 6,
    },
  },
  Tbs: {
    description: 'Tablespoon',
    to_anchor: {
      numerator: 1,
      denominator: 2,
    },
  },
  in3: {
    description: 'Cubic inch',
    to_anchor: 0.5541125541125541, // 1 / 1.8046875 (1 fl-oz = 231/128 in3)
  },
  'fl-oz': {
    description: 'Fluid Ounce',
    to_anchor: 1,
  },
  cup: {
    description: 'Cup',
    to_anchor: 8,
  },
  pnt: {
    description: 'Pint',
    to_anchor: 16,
  },
  qt: {
    description: 'Quart',
    to_anchor: 32,
  },
  gal: {
    description: 'Gallon',
    to_anchor: 128,
  },
  ft3: {
    description: 'Cubic foot',
    to_anchor: 957.5064935064935, // 1728 in3
  },
  yd3: {
    description: 'Cubic yard',
    to_anchor: 25852.675324675325, // 27 ft3
  },
};

const measure: Measure<VolumeSystems, VolumeUnits> = {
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
