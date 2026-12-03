import { Measure, Unit } from './../index.js';
export type AccelerationUnits = AccelerationMetricUnits;
export type AccelerationSystems = 'metric';

export type AccelerationMetricUnits = 'g-force' | 'm/s2' | 'g0';

const metric: Record<AccelerationMetricUnits, Unit> = {
  'g-force': {
    description: 'g-forces',
    to_anchor: 9.80665,
  },
  'm/s2': {
    description: 'meters per second squared',
    to_anchor: 1,
  },
  g0: {
    description: 'standard gravities',
    to_anchor: 9.80665,
  },
};

const measure: Measure<AccelerationSystems, AccelerationUnits> = {
  systems: {
    metric,
  },
};

export default measure;
