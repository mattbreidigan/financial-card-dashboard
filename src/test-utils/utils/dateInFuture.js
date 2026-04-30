import dayjs from 'dayjs';

const dateInFuture = (days) => dayjs().add(days, 'days').unix() * 1000;

export default dateInFuture;
