import { formatCents } from '@missionlane/js-utils';

const getPaymentAmountLabel = (paymentType, amount) => {
  if (paymentType === 'MINIMUM_PAYMENT') {
    return 'Minimum payment';
  }
  if (paymentType === 'STATEMENT_BALANCE') {
    return 'Statement balance';
  }
  return formatCents(amount);
};

export default getPaymentAmountLabel;
