import dayjs from 'dayjs';
import randomUnixDateInFuture from '../randomUnixDateInFuture';

test('randomUnixDateInFuture', () => {
  const now = dayjs().unix() * 1000;
  for (let i = 0; i < 50; i += 1) {
    const random = randomUnixDateInFuture(10);

    expect(random > now).toEqual(true);
  }
});
