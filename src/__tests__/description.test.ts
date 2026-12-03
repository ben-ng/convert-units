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
    description: 'US Survey Foot',
  });
  expect(convertAll().describe('kgf').description).toBe('Kilogram-force');
  expect(convertAll().describe('nMi').description).toBe('Nautical Mile');
  expect(convertAll().describe('C').description).toBe('degree Celsius');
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
    description: 'Meter',
  });
});

test('description is typed as string | undefined', () => {
  expectTypeOf<UnitDescription['description']>().toEqualTypeOf<
    string | undefined
  >();
  expectTypeOf<Unit['description']>().toEqualTypeOf<string | undefined>();
});

test('toBest returns the description of the best unit', () => {
  const best = convertAll(12000).from('mm').toBest();

  expect(best).toStrictEqual({ val: 12, unit: 'm', description: 'Meter' });
  expectTypeOf<
    BestResult<AllMeasuresUnits, number>['description']
  >().toEqualTypeOf<string | undefined>();
});

describe('custom units', () => {
  type Systems = 'A';
  type Units = 'a' | 'ah' | 'al';
  const custom: Measure<Systems, Units> = {
    systems: {
      A: {
        a: { to_anchor: 1 },
        ah: { to_anchor: 10, description: 'ten a' },
        al: { to_anchor: 0.1 },
      },
    },
  };
  const convert = configureMeasurements<'custom', Systems, Units>({ custom });

  test('units without a description convert normally', () => {
    expect(convert(5).from('ah').to('al')).toBe(500);
    expect(convert(30).from('al').toBest()).toStrictEqual({
      val: 3,
      unit: 'a',
      description: undefined,
    });
  });

  test('toBest returns the description of a custom unit, or undefined', () => {
    expect(convert(300).from('al').toBest()).toStrictEqual({
      val: 3,
      unit: 'ah',
      description: 'ten a',
    });
    expect(convert(0.5).from('al').toBest()).toStrictEqual({
      val: 0.5,
      unit: 'al',
      description: undefined,
    });
  });

  test('describe returns undefined when a unit has no description', () => {
    expect(convert().describe('a')).toEqual({
      abbr: 'a',
      measure: 'custom',
      system: 'A',
      description: undefined,
    });
    expect(convert().describe('ah').description).toBe('ten a');
  });

  test('a name property is a type error', () => {
    const unit: Unit = {
      // @ts-expect-error `name` was removed from `Unit` in 3.0
      name: { singular: 'a', plural: 'as' },
      to_anchor: 1,
    };
    expect(unit.to_anchor).toBe(1);
  });
});
