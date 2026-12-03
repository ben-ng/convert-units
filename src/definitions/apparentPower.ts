import { Measure, Unit } from './../index.js';
export type ApparentPowerUnits = ApparentPowerMetricUnits;
export type ApparentPowerSystems = 'SI';

export type ApparentPowerMetricUnits = 'VA' | 'mVA' | 'kVA' | 'MVA' | 'GVA';

const SI: Record<ApparentPowerMetricUnits, Unit> = {
  VA: {
    description: 'volt-amperes',
    to_anchor: 1,
  },
  mVA: {
    description: 'millivolt-amperes',
    to_anchor: 1e-3,
  },
  kVA: {
    description: 'kilovolt-amperes',
    to_anchor: 1e3,
  },
  MVA: {
    description: 'megavolt-amperes',
    to_anchor: 1e6,
  },
  GVA: {
    description: 'gigavolt-amperes',
    to_anchor: 1e9,
  },
};

const measure: Measure<ApparentPowerSystems, ApparentPowerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
