import { Measure, Unit } from './../index.js';
export type ApparentPowerUnits = ApparentPowerMetricUnits;
export type ApparentPowerSystems = 'SI';

export type ApparentPowerMetricUnits = 'VA' | 'mVA' | 'kVA' | 'MVA' | 'GVA';

const SI: Record<ApparentPowerMetricUnits, Unit> = {
  VA: {
    description: 'Volt-Ampere',
    to_anchor: 1,
  },
  mVA: {
    description: 'Millivolt-Ampere',
    to_anchor: 1e-3,
  },
  kVA: {
    description: 'Kilovolt-Ampere',
    to_anchor: 1e3,
  },
  MVA: {
    description: 'Megavolt-Ampere',
    to_anchor: 1e6,
  },
  GVA: {
    description: 'Gigavolt-Ampere',
    to_anchor: 1e9,
  },
};

const measure: Measure<ApparentPowerSystems, ApparentPowerUnits> = {
  systems: {
    SI,
  },
};

export default measure;
