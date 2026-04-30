import dayjs from 'dayjs';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';

const PaymentMessage = ({
  cardLast4,
  children,
}: {
  cardLast4?: string;
  children: React.ReactNode;
}): JSX.Element => (
  <div className="mb4">
    <p>{children}</p>
    <p>
      By submitting this payment, you are authorizing this one-time ACH
      electronic debit toward payment of your credit card
      {cardLast4 && ` ending in ${cardLast4}`}.
    </p>
  </div>
);

const SameDayPaymentMessage = (): JSX.Element => (
  <>
    <FontAwesomeIcon icon={faExclamationTriangle} color="#fdca06" />{' '}
    <strong>
      You won’t be able to cancel this payment once you submit it,
    </strong>{' '}
    so make sure you review the above information before you move on.
  </>
);

const ScheduledPaymentMessage = ({
  paymentDate,
}: {
  paymentDate?: string | null;
}): JSX.Element => (
  <strong>
    You can edit or cancel this payment until
    <br />
    11:59 p.m. ET on{' '}
    {paymentDate
      ? dayjs(paymentDate).subtract(1, 'days').format('dddd, MM/DD/YY')
      : 'the day before the payment date'}
    .
  </strong>
);

export { PaymentMessage, SameDayPaymentMessage, ScheduledPaymentMessage };
