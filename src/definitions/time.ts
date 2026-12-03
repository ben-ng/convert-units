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
    description: 'Nanosecond',
    to_anchor: {
      numerator: 1,
      denominator: 1e9,
    },
  },
  mu: {
    description: 'Microsecond',
    to_anchor: {
      numerator: 1,
      denominator: 1e6,
    },
  },
  ms: {
    description: 'Millisecond',
    to_anchor: {
      numerator: 1,
      denominator: 1e3,
    },
  },
  s: {
    description: 'Second',
    to_anchor: 1,
  },
  min: {
    description: 'Minute',
    to_anchor: 60,
  },
  h: {
    description: 'Hour',
    to_anchor: 3.6e3, // 60 * 60
  },
  d: {
    description: 'Day',
    to_anchor: 8.64e4, // 60 * 60 * 24
  },
  week: {
    description: 'Week',
    to_anchor: 6.048e5, // 60 * 60 * 24 * 7
  },
  month: {
    description: 'Month',
    to_anchor: {
      numerator: 3.15576e7, // 60 * 60 * 24 * 365.25
      denominator: 12,
    },
  },
  year: {
    description: 'Year',
    to_anchor: 3.15576e7, // 60 * 60 * 24 * 365.25,
  },
  decade: {
    description: 'Decade',
    to_anchor: 3.15576e8, // 60 * 60 * 24 * 365.25 * 10,
  },
  century: {
    description: 'Century',
    to_anchor: 3.15576e9, // 60 * 60 * 24 * 365.25 * 100,
  },
};

const measure: Measure<TimeSystems, TimeUnits> = {
  systems: {
    SI,
  },
};

export default measure;
