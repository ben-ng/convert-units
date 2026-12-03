import { Measure, Unit } from './../index.js';
export type EnergyUnits = EnergySIUnits | EnergyNutritionUnits;
export type EnergySystems = 'SI' | 'nutrition';

export type EnergySIUnits =
  'Ws' | 'Wm' | 'Wh' | 'mWh' | 'kWh' | 'MWh' | 'GWh' | 'J' | 'kJ' | 'MJ' | 'GJ';

export type EnergyNutritionUnits = 'kcal' | 'cal';

const SI: Record<EnergySIUnits, Unit> = {
  Ws: {
    description: 'watt-seconds',
    to_anchor: 1,
  },
  Wm: {
    description: 'watt-minutes',
    to_anchor: 60,
  },
  Wh: {
    description: 'watt-hours',
    to_anchor: 3600,
  },
  mWh: {
    description: 'milliwatt-hours',
    to_anchor: 3.6,
  },
  kWh: {
    description: 'kilowatt-hours',
    to_anchor: 3.6e6,
  },
  MWh: {
    description: 'megawatt-hours',
    to_anchor: 3.6e9,
  },
  GWh: {
    description: 'gigawatt-hours',
    to_anchor: 3.6e12,
  },
  J: {
    description: 'joules',
    to_anchor: 1,
  },
  kJ: {
    description: 'kilojoules',
    to_anchor: 1000,
  },
  MJ: {
    description: 'megajoules',
    to_anchor: 1e6,
  },
  GJ: {
    description: 'gigajoules',
    to_anchor: 1e9,
  },
};

const nutrition: Record<EnergyNutritionUnits, Unit> = {
  cal: {
    description: 'calories',
    to_anchor: 1,
  },
  kcal: {
    description: 'kilocalories',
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
