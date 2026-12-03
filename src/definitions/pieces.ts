import { Measure, Unit } from './../index.js';
export type PiecesUnits = PiecesUnitUnits;
export type PiecesSystems = 'unit';

export type PiecesUnitUnits =
  | 'pcs'
  | 'bk-doz'
  | 'cp'
  | 'doz-doz'
  | 'doz'
  | 'gr-gr'
  | 'gros'
  | 'half-dozen'
  | 'long-hundred'
  | 'ream'
  | 'scores'
  | 'sm-gr'
  | 'trio';

const unit: Record<PiecesUnitUnits, Unit> = {
  pcs: {
    description: 'pieces',
    to_anchor: 1,
  },
  'bk-doz': {
    description: "baker's dozens",
    to_anchor: 13,
  },
  cp: {
    description: 'couples',
    to_anchor: 2,
  },
  'doz-doz': {
    description: 'dozen dozen',
    to_anchor: 144,
  },
  doz: {
    description: 'dozens',
    to_anchor: 12,
  },
  'gr-gr': {
    description: 'great gross',
    to_anchor: 1728,
  },
  gros: {
    description: 'gross',
    to_anchor: 144,
  },
  'half-dozen': {
    description: 'half dozens',
    to_anchor: 6,
  },
  'long-hundred': {
    description: 'long hundreds',
    to_anchor: 120,
  },
  ream: {
    description: 'reams',
    to_anchor: 500,
  },
  scores: {
    description: 'scores',
    to_anchor: 20,
  },
  'sm-gr': {
    description: 'small gross',
    to_anchor: 120,
  },
  trio: {
    description: 'trios',
    to_anchor: 3,
  },
};

const measure: Measure<PiecesSystems, PiecesUnits> = {
  systems: {
    unit,
  },
};

export default measure;
