import dayjs from 'dayjs';
import randomIntBetween from './randomIntBetween';

const randomUnixDateInFuture = (upperBound) =>
  dayjs().add(randomIntBetween(1, upperBound), 'days').unix() * 1000;

export default randomUnixDateInFuture;
