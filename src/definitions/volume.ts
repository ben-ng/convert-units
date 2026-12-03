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
    description: 'cubic millimeters',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  cm3: {
    description: 'cubic centimeters',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  dm3: {
    description: 'cubic decimeters',
    to_anchor: 1,
  },
  ml: {
    description: 'milliliters',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  cl: {
    description: 'centiliters',
    to_anchor: {
      numerator: 1,
      denominator: 100,
    },
  },
  dl: {
    description: 'deciliters',
    to_anchor: {
      numerator: 1,
      denominator: 10,
    },
  },
  l: {
    description: 'liters',
    to_anchor: 1,
  },
  kl: {
    description: 'kiloliters',
    to_anchor: 1e3,
  },
  Ml: {
    description: 'megaliters',
    to_anchor: 1e6,
  },
  Gl: {
    description: 'gigaliters',
    to_anchor: 1e9,
  },
  m3: {
    description: 'cubic meters',
    to_anchor: 1e3,
  },
  km3: {
    description: 'cubic kilometers',
    to_anchor: 1e12,
  },

  // Swedish units
  krm: {
    description: 'kryddmått',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  tsk: {
    description: 'teskedar',
    to_anchor: {
      numerator: 5,
      denominator: 1e3,
    },
  },
  msk: {
    description: 'matskedar',
    to_anchor: {
      numerator: 15,
      denominator: 1e3,
    },
  },
  kkp: {
    description: 'kaffekoppar',
    to_anchor: {
      numerator: 150,
      denominator: 1e3,
    },
  },
  glas: {
    description: 'glas',
    to_anchor: {
      numerator: 200,
      denominator: 1e3,
    },
  },
  kanna: {
    description: 'kannor',
    to_anchor: 2.617,
  },
};

const imperial: Record<VolumeImperialUnits, Unit> = {
  tsp: {
    description: 'teaspoons',
    to_anchor: {
      numerator: 1,
      denominator: 6,
    },
  },
  Tbs: {
    description: 'tablespoons',
    to_anchor: {
      numerator: 1,
      denominator: 2,
    },
  },
  in3: {
    description: 'cubic inches',
    to_anchor: 0.5541125541125541, // 1 / 1.8046875 (1 fl-oz = 231/128 in3)
  },
  'fl-oz': {
    description: 'fluid ounces',
    to_anchor: 1,
  },
  cup: {
    description: 'cups',
    to_anchor: 8,
  },
  pnt: {
    description: 'pints',
    to_anchor: 16,
  },
  qt: {
    description: 'quarts',
    to_anchor: 32,
  },
  gal: {
    description: 'gallons',
    to_anchor: 128,
  },
  ft3: {
    description: 'cubic feet',
    to_anchor: 957.5064935064935, // 1728 in3
  },
  yd3: {
    description: 'cubic yards',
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
