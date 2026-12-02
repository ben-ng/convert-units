import {
  computeGoldenValues,
  readGoldenFile,
  readGoldenValues,
  serializeGoldenValues,
} from './golden.js';

// If this test fails, a conversion output changed. If the change is
// intentional, run `npm run test:golden:update`, commit the updated
// `golden/conversions.json`, and state the versioning category of the change
// in the PR (see "Versioning and output changes" in CONTRIBUTING.md).
test('conversion outputs match the golden values', () => {
  const actual = computeGoldenValues();
  const expected = readGoldenValues();

  const changed: string[] = [];
  for (const key of Object.keys(actual)) {
    if (!(key in expected)) {
      changed.push(`added   ${key}: ${actual[key]}`);
    } else if (!Object.is(actual[key], expected[key])) {
      changed.push(`changed ${key}: ${expected[key]} -> ${actual[key]}`);
    }
  }
  for (const key of Object.keys(expected)) {
    if (!(key in actual)) {
      changed.push(`removed ${key}: ${expected[key]}`);
    }
  }

  expect(changed).toEqual([]);
});

// Keeps the file sorted with one entry per line, so hand edits or merge
// resolutions can't silently reorder it.
test('golden file is in canonical form', () => {
  const text = readGoldenFile();
  expect(serializeGoldenValues(JSON.parse(text))).toBe(text);
});
