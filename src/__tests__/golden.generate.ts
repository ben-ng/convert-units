// Not a regular test file (it does not match the `.test.ts` pattern).
// Run via `npm run test:golden:update` to regenerate golden/conversions.json
// from the current definitions.
import {
  computeGoldenValues,
  GOLDEN_FILE,
  writeGoldenValues,
} from './golden.js';

test('regenerate golden values', () => {
  const values = computeGoldenValues();
  writeGoldenValues(values);
  console.log(
    `Wrote ${Object.keys(values).length} conversions to ${GOLDEN_FILE}`
  );
  expect(Object.keys(values).length).toBeGreaterThan(0);
});
