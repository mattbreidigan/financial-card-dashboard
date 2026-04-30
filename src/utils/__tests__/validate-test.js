import validate from '../validate';

const testString = 'abcd1234';

it('length less than arg yields true', () => {
  expect(validate.lengthLessThanOrEqualTo(testString, 100)).toEqual(true);
});

it('length equal to arg yields true', () => {
  expect(validate.lengthLessThanOrEqualTo(testString, 8)).toEqual(true);
});

it('length greater than arg yields false', () => {
  expect(validate.lengthLessThanOrEqualTo(testString, 0)).toEqual(false);
});
