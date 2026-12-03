import { Measure, Unit } from './../index.js';
export type AngleUnits = AngleSIUnits;
export type AngleSystems = 'SI';

export type AngleSIUnits = 'rad' | 'deg' | 'grad' | 'arcmin' | 'arcsec';

const SI: Record<AngleSIUnits, Unit> = {
  rad: {
    description: 'radians',
    to_anchor: {
      numerator: 180,
      denominator: Math.PI,
    },
  },
  deg: {
    description: 'degrees',
    to_anchor: 1,
  },
  grad: {
    description: 'gradians',
    to_anchor: {
      numerator: 9,
      denominator: 10,
    },
  },
  arcmin: {
    description: 'arcminutes',
    to_anchor: {
      numerator: 1,
      denominator: 60,
    },
  },
  arcsec: {
    description: 'arcseconds',
    to_anchor: {
      numerator: 1,
      denominator: 3600,
    },
  },
};

const measure: Measure<AngleSystems, AngleUnits> = {
  systems: {
    SI,
  },
};

export default measure;
