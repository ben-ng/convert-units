import { Measure, Unit } from './../index.js';
export type ChargeUnits = ChargeSIUnits;
export type ChargeSystems = 'SI';

export type ChargeSIUnits = 'c' | 'mC' | 'μC' | 'nC' | 'pC';

const SI: Record<ChargeSIUnits, Unit> = {
  c: {
    description: 'Coulomb',
    to_anchor: 1,
  },
  mC: {
    description: 'Millicoulomb',
    to_anchor: {
      numerator: 1,
      denominator: 1000,
    },
  },
  μC: {
    description: 'Microcoulomb',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  nC: {
    description: 'Nanocoulomb',
    to_anchor: 1e-9,
  },
  pC: {
    description: 'Picocoulomb',
    to_anchor: 1e-12,
  },
};

const measure: Measure<ChargeSystems, ChargeUnits> = {
  systems: {
    SI,
  },
};

export default measure;
