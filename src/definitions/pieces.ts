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
    description: 'Piece',
    to_anchor: 1,
  },
  'bk-doz': {
    description: "Baker's dozen",
    to_anchor: 13,
  },
  cp: {
    description: 'Couple',
    to_anchor: 2,
  },
  'doz-doz': {
    description: 'Dozen Dozen',
    to_anchor: 144,
  },
  doz: {
    description: 'Dozen',
    to_anchor: 12,
  },
  'gr-gr': {
    description: 'Great Gross',
    to_anchor: 1728,
  },
  gros: {
    description: 'Gross',
    to_anchor: 144,
  },
  'half-dozen': {
    description: 'Half Dozen',
    to_anchor: 6,
  },
  'long-hundred': {
    description: 'Long Hundred',
    to_anchor: 120,
  },
  ream: {
    description: 'Ream',
    to_anchor: 500,
  },
  scores: {
    description: 'Score',
    to_anchor: 20,
  },
  'sm-gr': {
    description: 'Small Gross',
    to_anchor: 120,
  },
  trio: {
    description: 'Trio',
    to_anchor: 3,
  },
};

const measure: Measure<PiecesSystems, PiecesUnits> = {
  systems: {
    unit,
  },
};

export default measure;
