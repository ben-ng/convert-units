import { Measure, Unit } from './../index.js';
export type TimeUnits = TimeSIUnits;
export type TimeSystems = 'SI';

export type TimeSIUnits =
  | 'ns'
  | 'mu'
  | 'ms'
  | 's'
  | 'min'
  | 'h'
  | 'd'
  | 'week'
  | 'month'
  | 'year'
  | 'decade'
  | 'century';

const SI: Record<TimeSIUnits, Unit> = {
  ns: {
    description: 'nanoseconds',
    to_anchor: {
      numerator: 1,
      denominator: 1e9,
    },
  },
  mu: {
    description: 'microseconds',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  ms: {
    description: 'milliseconds',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  s: {
    description: 'seconds',
    to_anchor: 1,
  },
  min: {
    description: 'minutes',
    to_anchor: 60,
  },
  h: {
    description: 'hours',
    to_anchor: 3.6e3, // 60 * 60
  },
  d: {
    description: 'days',
    to_anchor: 8.64e4, // 60 * 60 * 24
  },
  week: {
    description: 'weeks',
    to_anchor: 6.048e5, // 60 * 60 * 24 * 7
  },
  month: {
    description: 'months',
    to_anchor: {
      numerator: 3.15576e7, // 60 * 60 * 24 * 365.25
      denominator: 12,
    },
  },
  year: {
    description: 'years',
    to_anchor: 3.15576e7, // 60 * 60 * 24 * 365.25,
  },
  decade: {
    description: 'decades',
    to_anchor: 3.15576e8, // 60 * 60 * 24 * 365.25 * 10,
  },
  century: {
    description: 'centuries',
    to_anchor: 3.15576e9, // 60 * 60 * 24 * 365.25 * 100,
  },
};

const measure: Measure<TimeSystems, TimeUnits> = {
  systems: {
    SI,
  },
};

export default measure;
