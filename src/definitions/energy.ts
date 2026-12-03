import { Measure, Unit } from './../index.js';
export type EnergyUnits = EnergySIUnits | EnergyNutritionUnits;
export type EnergySystems = 'SI' | 'nutrition';

export type EnergySIUnits =
  'Ws' | 'Wm' | 'Wh' | 'mWh' | 'kWh' | 'MWh' | 'GWh' | 'J' | 'kJ' | 'MJ' | 'GJ';

export type EnergyNutritionUnits = 'kcal' | 'cal';

const SI: Record<EnergySIUnits, Unit> = {
  Ws: {
    description: 'Watt-second',
    to_anchor: 1,
  },
  Wm: {
    description: 'Watt-minute',
    to_anchor: 60,
  },
  Wh: {
    description: 'Watt-hour',
    to_anchor: 3600,
  },
  mWh: {
    description: 'Milliwatt-hour',
    to_anchor: 3.6,
  },
  kWh: {
    description: 'Kilowatt-hour',
    to_anchor: 3.6e6,
  },
  MWh: {
    description: 'Megawatt-hour',
    to_anchor: 3.6e9,
  },
  GWh: {
    description: 'Gigawatt-hour',
    to_anchor: 3.6e12,
  },
  J: {
    description: 'Joule',
    to_anchor: 1,
  },
  kJ: {
    description: 'Kilojoule',
    to_anchor: 1000,
  },
  MJ: {
    description: 'Megajoule',
    to_anchor: 1e6,
  },
  GJ: {
    description: 'Gigajoule',
    to_anchor: 1e9,
  },
};

const nutrition: Record<EnergyNutritionUnits, Unit> = {
  cal: {
    description: 'calorie',
    to_anchor: 1,
  },
  kcal: {
    description: 'Kilocalorie',
    to_anchor: 1000,
  },
};
const measure: Measure<EnergySystems, EnergyUnits> = {
  systems: {
    SI,
    nutrition,
  },
  anchors: {
    SI: {
      nutrition: {
        ratio: {
          numerator: 1,
          denominator: 4.184,
        },
      },
    },
    nutrition: {
      SI: {
        ratio: 4.184,
      },
    },
  },
};

export default measure;
