import dayjs from 'dayjs';
import randomUnixDateInPast from '../randomUnixDateInPast';

test('randomUnixDateInPast', () => {
  const now = dayjs().unix() * 1000;
  for (let i = 0; i < 50; i += 1) {
    const random = randomUnixDateInPast(10);

    expect(random < now).toEqual(true);
  }
});
