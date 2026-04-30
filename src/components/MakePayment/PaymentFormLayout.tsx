import { ScheduledPaymentsV2 } from 'components/UpcomingPayments/ScheduledPayments';
import { UpcomingAutopay } from 'components/UpcomingPayments/UpcomingAutopay';
import {
  MakePaymentQuery_account_autopay,
  MakePaymentQuery_account_statuses,
} from './gql/types/MakePaymentQuery';
import { UpcomingPaymentsQuery_account_upcomingPayments } from './types/UpcomingPaymentsQuery';
import './PaymentFormLayout.css';

interface PaymentFormLayoutProps {
  statuses: MakePaymentQuery_account_statuses | undefined;
  upcomingPayments:
    | UpcomingPaymentsQuery_account_upcomingPayments[]
    | undefined;
  autopay: MakePaymentQuery_account_autopay | undefined;
  children: JSX.Element;
}

export const PaymentFormLayout = ({
  statuses,
  upcomingPayments,
  autopay,
  children,
}: PaymentFormLayoutProps) => {
  return (
    <div className="make-payment-page-body">
      <div className="make-payment-form">{children}</div>
      <div className="upcoming-payments-container">
        <UpcomingAutopay autopay={autopay} statuses={statuses} />
        <ScheduledPaymentsV2 upcomingPayments={upcomingPayments} />
      </div>
    </div>
  );
};
