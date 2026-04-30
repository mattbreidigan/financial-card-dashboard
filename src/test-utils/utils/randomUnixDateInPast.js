import dayjs from 'dayjs';
import randomIntBetween from './randomIntBetween';

const randomUnixDateInPast = (lowerBound) =>
  dayjs().subtract(randomIntBetween(1, lowerBound), 'days').unix() * 1000;

export default randomUnixDateInPast;
