import dayjs from 'dayjs';
import { ActivityState, ActivityType, PaymentType } from 'graphql/globalTypes';
import { AutopayFields } from 'queries/types/AutopayFields';
import { PaymentFields } from 'queries/types/PaymentFields';

export interface ScheduledPayment
  extends Omit<PaymentFields, '__typename' | 'reference' | 'type'> {
  type: PaymentType | ActivityType;
}

const convertAutopayToScheduledPayment = (
  autopay: AutopayFields,
): ScheduledPayment => {
  let paymentAmount = 0;

  if (autopay.paymentType === PaymentType.MONTHLY_FIXED) {
    paymentAmount = -autopay.amount;
  }

  return {
    id: autopay.id,
    state: ActivityState.SCHEDULED,
    amount: paymentAmount,
    fundingAccount: autopay.fundingAccount,
    type: autopay.paymentType,
    // @TODO Autopay.nextPaymentDate should not be nullable. Once fixed in Payments service/Orchestrator, remove the autopay.dayOfMonth fallback
    date:
      autopay.nextPaymentDate ||
      dayjs().date(autopay.dayOfMonth).format('YYYY-MM-DD'),
    description: 'Autopay',
  };
};

export default convertAutopayToScheduledPayment;
