import { expectTypeOf } from 'expect-type';
import configureMeasurements, {
  type BestResult,
  type Measure,
  type Unit,
  type UnitDescription,
} from '..';
import allMeasures, {
  AllMeasures,
  AllMeasuresSystems,
  AllMeasuresUnits,
} from '../definitions/all';
import length, { LengthSystems, LengthUnits } from '../definitions/length';

const convertAll = configureMeasurements<
  AllMeasures,
  AllMeasuresSystems,
  AllMeasuresUnits
>(allMeasures);

test('every built-in unit has a non-empty description', () => {
  const missing = convertAll()
    .list()
    .filter(
      (unit) =>
        typeof unit.description !== 'string' || unit.description.trim() === ''
    )
    .map((unit) => `${unit.measure}:${unit.abbr}`);

  expect(convertAll().list().length).toBeGreaterThan(0);
  expect(missing).toEqual([]);
});

test('describe returns the description', () => {
  expect(convertAll().describe('ft-us')).toEqual({
    abbr: 'ft-us',
    measure: 'length',
    system: 'imperial',
    description: 'US survey feet',
  });
  expect(convertAll().describe('kgf').description).toBe('kilograms-force');
  expect(convertAll().describe('nMi').description).toBe('nautical miles');
  expect(convertAll().describe('C').description).toBe('degrees Celsius');
});

test('list returns the description', () => {
  const convert = configureMeasurements<'length', LengthSystems, LengthUnits>({
    length,
  });
  const m = convert()
    .list('length')
    .find((unit) => unit.abbr === 'm');

  expect(m).toEqual({
    abbr: 'm',
    measure: 'length',
    system: 'metric',
    description: 'meters',
  });
});

test('description is typed as a required string', () => {
  expectTypeOf<UnitDescription['description']>().toEqualTypeOf<string>();
  expectTypeOf<Unit['description']>().toEqualTypeOf<string>();
  expectTypeOf<
    BestResult<AllMeasuresUnits, number>['description']
  >().toEqualTypeOf<string>();
});

test('toBest returns the description of the best unit', () => {
  expect(convertAll(12000).from('mm').toBest()).toStrictEqual({
    val: 12,
    unit: 'm',
    description: 'meters',
  });
});

test('every built-in unit returns a string description from toBest', () => {
  const missing = convertAll()
    .list()
    .filter((unit) => {
      const best = convertAll(1).from(unit.abbr).toBest();
      return typeof best?.description !== 'string' || best.description === '';
    })
    .map((unit) => `${unit.measure}:${unit.abbr}`);

  expect(missing).toEqual([]);
});

describe('custom units', () => {
  type Systems = 'A';
  type Units = 'a' | 'ah' | 'al';
  const custom: Measure<Systems, Units> = {
    systems: {
      A: {
        a: { to_anchor: 1, description: 'base a' },
        ah: { to_anchor: 10, description: 'ten a' },
        al: { to_anchor: 0.1, description: 'tenth of an a' },
      },
    },
  };
  const convert = configureMeasurements<'custom', Systems, Units>({ custom });

  test('describe, list and toBest return the custom description', () => {
    expect(convert().describe('a')).toStrictEqual({
      abbr: 'a',
      measure: 'custom',
      system: 'A',
      description: 'base a',
    });
    expect(
      convert()
        .list('custom')
        .map((u) => u.description)
    ).toEqual(['base a', 'ten a', 'tenth of an a']);
    expect(convert(300).from('al').toBest()).toStrictEqual({
      val: 3,
      unit: 'ah',
      description: 'ten a',
    });
    expect(convert(0.5).from('al').toBest()).toStrictEqual({
      val: 0.5,
      unit: 'al',
      description: 'tenth of an a',
    });
  });

  test('a unit without a description is a type error', () => {
    // @ts-expect-error `description` is required on `Unit`
    const unit: Unit = { to_anchor: 1 };
    expect(unit.to_anchor).toBe(1);
  });

  test('a name property is a type error', () => {
    const unit: Unit = {
      description: 'a',
      // @ts-expect-error `name` was removed from `Unit` in 3.0
      name: { singular: 'a', plural: 'as' },
      to_anchor: 1,
    };
    expect(unit.to_anchor).toBe(1);
  });
});
