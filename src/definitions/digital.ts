import { Measure, Unit } from './../index.js';

export type DigitalUnits =
  DigitalBitUnits | DigitalByteUnits | DigitalIECBitUnits | DigitalIECByteUnits;

export type DigitalSystems = 'bit' | 'byte' | 'IECBit' | 'IECByte';

export type DigitalBitUnits = 'bit' | 'kb' | 'Mb' | 'Gb' | 'Tb';
export type DigitalByteUnits = 'byte' | 'kB' | 'MB' | 'GB' | 'TB';
export type DigitalIECBitUnits = 'Kib' | 'Mib' | 'Gib' | 'Tib';
export type DigitalIECByteUnits = 'KiB' | 'MiB' | 'GiB' | 'TiB';

const bit: Record<DigitalBitUnits, Unit> = {
  bit: {
    description: 'bits',
    to_anchor: 1,
  },
  kb: {
    description: 'kilobits',
    to_anchor: 1e3,
  },
  Mb: {
    description: 'megabits',
    to_anchor: 1e6,
  },
  Gb: {
    description: 'gigabits',
    to_anchor: 1e9,
  },
  Tb: {
    description: 'terabits',
    to_anchor: 1e12,
  },
};

const byte: Record<DigitalByteUnits, Unit> = {
  byte: {
    description: 'bytes',
    to_anchor: 1,
  },
  kB: {
    description: 'kilobytes',
    to_anchor: 1e3,
  },
  MB: {
    description: 'megabytes',
    to_anchor: 1e6,
  },
  GB: {
    description: 'gigabytes',
    to_anchor: 1e9,
  },
  TB: {
    description: 'terabytes',
    to_anchor: 1e12,
  },
};

const IECBit: Record<DigitalIECBitUnits, Unit> = {
  Kib: {
    description: 'kibibits',
    to_anchor: 1,
  },
  Mib: {
    description: 'mebibits',
    to_anchor: 1024,
  },
  Gib: {
    description: 'gibibits',
    to_anchor: 1.048576e6,
  },
  Tib: {
    description: 'tebibits',
    to_anchor: 1.073741824e9,
  },
};

const IECByte: Record<DigitalIECByteUnits, Unit> = {
  KiB: {
    description: 'kibibytes',
    to_anchor: 1,
  },
  MiB: {
    description: 'mebibytes',
    to_anchor: 1024,
  },
  GiB: {
    description: 'gibibytes',
    to_anchor: 1.048576e6,
  },
  TiB: {
    description: 'tebibytes',
    to_anchor: 1.073741824e9,
  },
};

const measure: Measure<DigitalSystems, DigitalUnits> = {
  systems: {
    bit,
    byte,
    IECBit,
    IECByte,
  },
  anchors: {
    bit: {
      byte: {
        ratio: 1.25e-1,
      },
      IECBit: {
        ratio: 9.765625e-4,
      },
      IECByte: {
        ratio: 1.220703125e-4,
      },
    },
    byte: {
      bit: {
        ratio: 8,
      },
      IECBit: {
        ratio: 7.8125e-3,
      },
      IECByte: {
        ratio: 9.765625e-4,
      },
    },
    IECBit: {
      bit: {
        ratio: 1024,
      },
      byte: {
        ratio: 1.28e2,
      },
      IECByte: {
        ratio: 1.25e-1,
      },
    },
    IECByte: {
      bit: {
        ratio: 8.192e3,
      },
      byte: {
        ratio: 1024,
      },
      IECBit: {
        ratio: 8,
      },
    },
  },
};

export default measure;
