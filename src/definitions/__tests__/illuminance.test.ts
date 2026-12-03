import configureMeasurements from '../..';
import illuminance, {
  IlluminanceSystems,
  IlluminanceUnits,
} from '../illuminance';

test('ft-cd to lx', () => {
  const convert = configureMeasurements<
    'illuminance',
    IlluminanceSystems,
    IlluminanceUnits
  >({
    illuminance,
  });
  expect(convert(1).from('ft-cd').to('lx')).toBe(10.763910416709722);
});

test('lx to ft-cd', () => {
  const convert = configureMeasurements<
    'illuminance',
    IlluminanceSystems,
    IlluminanceUnits
  >({
    illuminance,
  });
  expect(convert(1).from('lx').to('ft-cd')).toBe(0.09290304);
});

test('ft-cd and lx use the exact square foot of 0.09290304 m2', () => {
  const convert = configureMeasurements<
    'illuminance',
    IlluminanceSystems,
    IlluminanceUnits
  >({
    illuminance,
  });
  expect(convert(0.09290304).from('ft-cd').to('lx')).toBeCloseTo(1, 12);
  expect(convert(1).from('lx').to('ft-cd')).toBeCloseTo(0.09290304, 12);
});
