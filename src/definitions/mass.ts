import { Measure, Unit } from './../index.js';
export type MassUnits = MassMetricUnits | MassImperialUnits;
export type MassSystems = 'metric' | 'imperial';

export type MassMetricUnits = 'mcg' | 'mg' | 'g' | 'kg' | 'mt';
export type MassImperialUnits = 'oz' | 'lb' | 'st' | 't';

const metric: Record<MassMetricUnits, Unit> = {
  mcg: {
    description: 'Microgram',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  mg: {
    description: 'Milligram',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  g: {
    description: 'Gram',
    to_anchor: 1,
  },
  kg: {
    description: 'Kilogram',
    to_anchor: 1e3,
  },
  mt: {
    description: 'Metric Tonne',
    to_anchor: 1e6,
  },
};

const imperial: Record<MassImperialUnits, Unit> = {
  oz: {
    description: 'Ounce',
    to_anchor: {
      numerator: 1,
      denominator: 16,
    },
  },
  lb: {
    description: 'Pound',
    to_anchor: 1,
  },
  st: {
    description: 'Stone',
    to_anchor: 14,
  },
  t: {
    description: 'Short ton',
    to_anchor: 2e3,
  },
};

const measure: Measure<MassSystems, MassUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1,
          denominator: 453.59237,
        },
      },
    },
    imperial: {
      metric: {
        ratio: 453.59237,
      },
    },
  },
};

export default measure;
