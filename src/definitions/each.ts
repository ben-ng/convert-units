import { Measure, Unit } from './../index.js';
export type EachUnits = EachMetricUnits;
export type EachSystems = 'metric';

export type EachMetricUnits = 'ea' | 'dz';

const metric: Record<EachMetricUnits, Unit> = {
  ea: {
    description: 'each',
    to_anchor: 1,
  },
  dz: {
    description: 'dozens',
    to_anchor: 12,
  },
};

const measure: Measure<EachSystems, EachUnits> = {
  systems: {
    metric,
  },
};

export default measure;
