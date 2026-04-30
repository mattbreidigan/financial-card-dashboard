import dayjs from 'dayjs';
import { Link } from 'react-router-dom';
import cx from 'classnames';

import {
  CheckIcon,
  ReloadIcon,
  XIcon,
  Tooltip,
  InfoIcon,
} from '@missionlane/react-shared-ui-library';
import { formatCents, effectivePaymentDate } from '@missionlane/js-utils';

import canCancelPayment from 'utils/treatments/canCancelPayment';
import { ActivityState, ActivityType, PaymentType } from 'graphql/globalTypes';
import { SizeMeProps } from 'react-sizeme';
import { ScheduledPayment } from 'utils/convertAutopayToScheduledPayment';

export const AUTOPAY_TYPES = [
  'MONTHLY_CURRENT_BALANCE',
  'MONTHLY_FIXED',
  'MONTHLY_MINIMUM',
  'MONTHLY_STATEMENT_BALANCE',
];
const DATE_FORMAT = 'ddd, MMM D, YYYY';

const autopayTooltipMessage = (
  type: ScheduledPayment['type'],
  amount: number,
) => {
  if (
    type === PaymentType.MONTHLY_MINIMUM ||
    type === PaymentType.MONTHLY_STATEMENT_BALANCE
  ) {
    if (amount === 0) {
      return `You do not have a remaining ${
        type === PaymentType.MONTHLY_MINIMUM
          ? 'minimum payment due'
          : 'statement balance'
      } this billing cycle.`;
    }
    return 'We may reduce your Auto Pay amount this billing cycle if you make other non-Auto Pay payments before your Auto Pay executes.';
  }
  return 'We may reduce your Auto Pay amount if it exceeds your current balance, and we may increase it if your minimum payment due is not covered.';
};

const getPaymentState = (payment: ScheduledPayment) => {
  if (canCancelPayment(payment)) {
    return (
      <Link
        to={`payments/cancel-payment/${payment.id}`}
        className="blue hover-indigo link"
      >
        Cancel
      </Link>
    );
  }

  if (
    // Returned payments are typed as POSTED PURCHASE for now
    payment.type === ActivityType.PURCHASE &&
    payment.state === ActivityState.POSTED
  ) {
    return (
      <span className="light-ink">
        <XIcon className=" v-mid light-ink red" small />
        Returned
      </span>
    );
  }

  if (payment.state === ActivityState.POSTED) {
    return (
      <span className="light-ink">
        <CheckIcon className="pr2 v-mid green" small />
        Paid
      </span>
    );
  }

  if (AUTOPAY_TYPES.includes(payment.type)) {
    return (
      <>
        <Link to="payments/manage-auto-pay" className="no-underline">
          <span className="blue hover-indigo mr2 fw5">Manage Auto Pay</span>
        </Link>
        <Tooltip message={autopayTooltipMessage(payment.type, payment.amount)}>
          <InfoIcon color="blue hover-indigo" />
        </Tooltip>
      </>
    );
  }

  if (payment.state === ActivityState.CANCELLED) {
    return (
      <span className="light-ink">
        <XIcon className="pr2 v-mid red" small />
        Canceled
      </span>
    );
  }

  if (payment.state === ActivityState.PENDING) {
    return <span className="light-ink i">Pending</span>;
  }

  return undefined;
};

const getPaymentSource = (payment: ScheduledPayment) => {
  if (
    payment.state === ActivityState.CANCELLED ||
    payment.state === ActivityState.POSTED
  ) {
    return undefined;
  }

  if (payment.fundingAccount?.bankName) {
    return `${payment.fundingAccount.bankName} (....${payment.fundingAccount.numberLast4})`;
  }

  return '';
};

const getPaymentAmount = (payment: ScheduledPayment) => {
  if (payment.type === PaymentType.MONTHLY_MINIMUM) {
    return 'Minimum payment';
  }
  if (payment.type === PaymentType.MONTHLY_STATEMENT_BALANCE) {
    return 'Statement balance';
  }
  return formatCents(payment.amount * -1);
};

interface Props {
  payment: ScheduledPayment;
  size?: SizeMeProps['size'];
  last: boolean;
}

const PaymentsOverviewItem = ({ payment, size, last }: Props) => {
  // since the modal has a mobile size layout even on a desktop screen
  // we can't simply use mobile css queries. So we've made this component aware
  // of its own size with sizeMe.
  const modalOrMobile = size?.width && size.width <= 400;

  const formattedPaymentDate =
    payment.state === ActivityState.PENDING
      ? effectivePaymentDate(payment.date).format(DATE_FORMAT)
      : dayjs(payment.date).format(DATE_FORMAT);

  const paymentAmount = getPaymentAmount(payment);
  const paymentSource = getPaymentSource(payment);
  const paymentState = getPaymentState(payment);

  if (modalOrMobile) {
    return (
      <li className={cx('list pv3 cf:after', { 'bb b--ink-20': !last })}>
        <div className="flex justify-between">
          <div>
            <span className="ink">{paymentAmount}</span>
          </div>
          <div className="fr tr light-ink">{formattedPaymentDate}</div>
        </div>
        <div className="cb light-ink">{paymentSource}</div>
        <div className="light-ink">{paymentState}</div>
      </li>
    );
  }

  return (
    <li
      className={cx('list flex-ns justify-between-ns pv3 cf:after', {
        'bb b--ink-20': !last,
      })}
    >
      <div className="w4">
        <span className="ink">{paymentAmount}</span>
        {AUTOPAY_TYPES.includes(payment.type) && (
          <ReloadIcon role="img" aria-label="recurring" className="ml1 green" />
        )}
      </div>
      <div className="w5">{paymentState}</div>
      <div className="w-33 cb tc light-ink">{paymentSource}</div>
      <div className="w-33 tr light-ink">{formattedPaymentDate}</div>
    </li>
  );
};

export default PaymentsOverviewItem;
