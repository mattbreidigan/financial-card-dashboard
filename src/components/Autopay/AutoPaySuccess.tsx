import { useEffect } from 'react';
import dayjs from 'dayjs';
import { CheckIcon } from '@missionlane/react-shared-ui-library';
import PreviousLink from 'components/General/PreviousLink';
import AutoPayPaymentDisplay from 'components/Autopay/AutoPayPaymentDisplay';
import { TrackService } from 'services';
import recentPendingPaymentsSum from './utils/recentPendingPaymentsSum';
import FlowHeader from '../General/FlowHeader';
import hasUnactivatedCard from '../../utils/hasUnactivatedCard';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { GET_ACTIVE_CARD_STATUS } from './queries';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { AddUpdateAutopay_account_upcomingPayments } from './types/AddUpdateAutopay';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { Link } from 'react-router-dom-v5-compat';
import { PaymentsSuccessButtons } from 'components/MakePayment/PaymentsSuccessButtons';
import LoadingSpinner from 'components/General/LoadingSpinner';

interface Props {
  data: any; // from FlowManager
  previousStep: (data: any) => void; // from FlowManager
  nextStep: (data: any) => void; // from FlowManager
  nextStatementCloseDate: string;
  minimumDue: number;
  upcomingPayments: AddUpdateAutopay_account_upcomingPayments[];
}

const PaymentSuccess = ({
  data: {
    amount,
    nextPaymentDate,
    fundingAccount,
    paymentType,
    dayOfMonth,
    confirmationId,
  },
  minimumDue,
  upcomingPayments,
  nextStatementCloseDate,
}: Props) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const { data, error, loading } = useAccountIdQuery(GET_ACTIVE_CARD_STATUS);

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Auto Pay Success', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <GenericFallbackFull />;
  }

  const cardIsActivated = !hasUnactivatedCard(
    data?.account?.cardDetails?.issuanceType,
  );

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          className="mb4"
          header="You're Done!"
          linkComponent={<PreviousLink />}
        />
      )}
      <div className="ph3 ph0-l">
        <div className="w-50-l center">
          <h4>
            <CheckIcon className="green mr2" />
            Making on-time payments just got easier
          </h4>
          <div className="light-ink mv4">
            {cardIsActivated && (
              <span>
                Your first payment date is
                <strong>
                  {' '}
                  {dayjs(nextPaymentDate).format('ddd, MMM D, YYYY')}.{' '}
                </strong>
              </span>
            )}
            Look for the payment labeled
            <strong> &ldquo;Mission Lane Visa&rdquo; </strong>
            on your bank statement.
          </div>
          <div className="light-ink mv4">
            {cardIsActivated && (
              <span>
                Your first payment date is
                <strong>
                  {' '}
                  {dayjs(nextPaymentDate).format('ddd, MMM D, YYYY')}.{' '}
                </strong>
              </span>
            )}
            We&rsquo;ve sent you a confirmation email with the details of your
            auto pay plan. Your confirmation number is {confirmationId}
          </div>
          <AutoPayPaymentDisplay
            amount={amount}
            paymentType={paymentType}
            dayOfMonth={dayOfMonth}
            firstPaymentDate={nextPaymentDate}
            fundingAccount={fundingAccount}
            paymentDateLabel="First payment"
          />

          {nextPaymentDate > nextStatementCloseDate &&
            recentPendingPaymentsSum(upcomingPayments, nextStatementCloseDate) <
              minimumDue && (
              <div className="f6 ink mv4 bg-washed-yellow ba b--ink-30 pa3">
                The due date for your current statement occurs before your first
                auto pay date. To avoid missing this month’s payment, you can{' '}
                <Link className="green no-underline" to="pay/make-ach-payment">
                  make a one-time payment
                </Link>{' '}
                now.
              </div>
            )}

          <PaymentsSuccessButtons />
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
