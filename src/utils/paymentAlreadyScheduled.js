import { getET } from '@missionlane/js-utils';
import dayjs from 'dayjs';

const paymentAlreadyScheduled = (paymentDate, upcomingPayments) => {
  return upcomingPayments.some((payment) =>
    dayjs(getET(paymentDate)).isSame(getET(payment.date), 'day'),
  );
};

export default paymentAlreadyScheduled;
