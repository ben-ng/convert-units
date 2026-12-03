import { Measure, Unit } from './../index.js';
export type PressureUnits = PressureMetricUnits | PressureImperialUnits;
export type PressureSystems = 'metric' | 'imperial';

export type PressureMetricUnits =
  'Pa' | 'kPa' | 'MPa' | 'hPa' | 'mbar' | 'bar' | 'torr' | 'mH2O' | 'mmHg';
export type PressureImperialUnits = 'psi' | 'ksi' | 'inHg';

const metric: Record<PressureMetricUnits, Unit> = {
  Pa: {
    description: 'pascals',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  kPa: {
    description: 'kilopascals',
    to_anchor: 1,
  },
  MPa: {
    description: 'megapascals',
    to_anchor: 1e3,
  },
  hPa: {
    description: 'hectopascals',
    to_anchor: {
      numerator: 1,
      denominator: 10,
    },
  },
  mbar: {
    description: 'millibars',
    to_anchor: 1e-1,
  },
  bar: {
    description: 'bars',
    to_anchor: 100,
  },
  torr: {
    description: 'torr',
    to_anchor: {
      numerator: 101325,
      denominator: 7.6e5,
    },
  },
  mH2O: {
    description: 'meters of water at 4 °C',
    to_anchor: 9.80665,
  },
  mmHg: {
    description: 'millimeters of mercury',
    to_anchor: 0.133322,
  },
};

const imperial: Record<PressureImperialUnits, Unit> = {
  psi: {
    description: 'pounds per square inch',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  ksi: {
    description: 'kilopounds per square inch',
    to_anchor: 1,
  },
  inHg: {
    description: 'inches of mercury',
    to_anchor: 4.91154e-4,
  },
};

const measure: Measure<PressureSystems, PressureUnits> = {
  systems: {
    metric,
    imperial,
  },
  anchors: {
    metric: {
      imperial: {
        ratio: {
          numerator: 1_290_320_000,
          denominator: 8_896_443_230_521,
        },
      },
    },
    imperial: {
      metric: {
        ratio: {
          numerator: 8_896_443_230_521,
          denominator: 1_290_320_000,
        },
      },
    },
  },
};

export default measure;
