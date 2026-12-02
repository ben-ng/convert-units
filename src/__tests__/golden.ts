import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import allMeasures from '../definitions/all.js';
import configureMeasurements from '../index.js';

/**
 * Golden values: the output of converting 1 of every unit to every other unit
 * in the same measure, using the built-in definitions and the default number
 * wrapper. Keys are `<measure> <from> -> <to>`. Any change to a conversion output shows up as a diff in
 * `golden/conversions.json`.
 *
 * Regenerate with `npm run test:golden:update`.
 */
export const GOLDEN_FILE = join(__dirname, 'golden', 'conversions.json');

export type GoldenValues = Record<string, number>;

const compare = (a: string, b: string): number => (a < b ? -1 : a > b ? 1 : 0);

export function computeGoldenValues(): GoldenValues {
  const convert = configureMeasurements(allMeasures);
  const values: GoldenValues = {};

  for (const measure of Object.keys(allMeasures).sort(compare)) {
    const units = convert().possibilities(measure).slice().sort(compare);
    for (const from of units) {
      for (const to of units) {
        if (from === to) continue;
        if (/\s/.test(measure + from + to)) {
          // Keys rely on whitespace never appearing in names, so that
          // sorting the key strings sorts by (measure, from, to).
          throw new Error(`Unexpected whitespace in ${measure}/${from}/${to}`);
        }
        const value = convert(1).from(from).to(to);
        if (!Number.isFinite(value) || Object.is(value, -0)) {
          throw new Error(
            `${measure}/${from}/${to} produced ${String(value)}, which cannot be stored as JSON`
          );
        }
        values[`${measure} ${from} -> ${to}`] = value;
      }
    }
  }

  return values;
}

/** One entry per line, keys in sorted order, so diffs read clearly. */
export function serializeGoldenValues(values: GoldenValues): string {
  const keys = Object.keys(values).sort(compare);
  const lines = keys.map(
    (key) => `  ${JSON.stringify(key)}: ${JSON.stringify(values[key])}`
  );
  return `{\n${lines.join(',\n')}\n}\n`;
}

export function readGoldenFile(): string {
  return readFileSync(GOLDEN_FILE, 'utf8');
}

export function readGoldenValues(): GoldenValues {
  return JSON.parse(readGoldenFile()) as GoldenValues;
}

export function writeGoldenValues(values: GoldenValues): void {
  writeFileSync(GOLDEN_FILE, serializeGoldenValues(values));
}
