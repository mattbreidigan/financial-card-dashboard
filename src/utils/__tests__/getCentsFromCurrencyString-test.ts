import getCentsFromCurrencyString from 'utils/getCentsFromCurrencyString';

test('12.63 should equal 1263', () => {
  expect(getCentsFromCurrencyString('12.63')).toEqual(1263);
});

test('1,263.00 should equal 126300', () => {
  expect(getCentsFromCurrencyString('1,263.00')).toEqual(126300);
});

test('1,263 should equal 126300', () => {
  expect(getCentsFromCurrencyString('1,263')).toEqual(126300);
});

test('1263 should equal 126300', () => {
  expect(getCentsFromCurrencyString('1263')).toEqual(126300);
});

test('12.6 should equal 1260', () => {
  expect(getCentsFromCurrencyString('12.6')).toEqual(1260);
});

test('$1,263.60 should equal 126360', () => {
  expect(getCentsFromCurrencyString('$1,263.60')).toEqual(126360);
});
