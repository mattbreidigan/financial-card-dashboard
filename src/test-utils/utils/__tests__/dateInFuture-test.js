import dayjs from 'dayjs';
import dateInFuture from '../dateInFuture';

test('dateInFuture returns a number', () => {
  expect(typeof dateInFuture()).toEqual('number');
});

test('dateInFuture adds days to now', () => {
  expect(dayjs().isBefore(dateInFuture(5), 'days')).toEqual(true);
});
