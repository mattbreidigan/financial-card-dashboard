import dayjs from 'dayjs';
import dateInPast from '../dateInPast';

test('dateInPast returns a number', () => {
  expect(typeof dateInPast()).toEqual('number');
});

test('dateInPast adds days to now', () => {
  expect(dayjs().isAfter(dateInPast(5), 'days')).toEqual(true);
});
