import { Measure, Unit } from './../index.js';
export type ChargeUnits = ChargeSIUnits;
export type ChargeSystems = 'SI';

export type ChargeSIUnits = 'c' | 'mC' | 'μC' | 'nC' | 'pC';

const SI: Record<ChargeSIUnits, Unit> = {
  c: {
    description: 'coulombs',
    to_anchor: 1,
  },
  mC: {
    description: 'millicoulombs',
    to_anchor: {
      numerator: 1,
      denominator: 1000,
    },
  },
  μC: {
    description: 'microcoulombs',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  nC: {
    description: 'nanocoulombs',
    to_anchor: 1e-9,
  },
  pC: {
    description: 'picocoulombs',
    to_anchor: 1e-12,
  },
};

const measure: Measure<ChargeSystems, ChargeUnits> = {
  systems: {
    SI,
  },
};

export default measure;
