import dayjs from 'dayjs';

const dateInPast = (days) => dayjs().subtract(days, 'days').unix() * 1000;

export default dateInPast;
