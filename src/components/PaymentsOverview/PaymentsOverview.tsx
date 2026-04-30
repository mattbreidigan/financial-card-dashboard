import { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import convertAutopayToScheduledPayment, {
  ScheduledPayment,
} from 'utils/convertAutopayToScheduledPayment';
import { TrackService } from 'services';
import PreviousLink from '../General/PreviousLink';
import PaymentsOverviewLinks from './PaymentsOverviewLinks';
import PaymentsOverviewItems from './PaymentsOverviewItems';
import MorePaymentHistoryModal from './MorePaymentHistoryModal';
import PaymentKard from '../PaymentKard';
import FlowHeader from '../General/FlowHeader';
import NextLink from '../General/__deprecated__/NextLinkV5';
import DontSeeScheduledPaymentsAlert from './DontSeeScheduledPaymentsAlert';
import { gql } from '@apollo/client';
import AUTOPAY_FIELDS from 'queries/AutopayFieldsFragment';
import PAYMENT_FIELDS from 'queries/PaymentFieldsFragment';
import { ActivityState } from 'graphql/globalTypes';
import { sortArrayByDate } from 'utils/sortArrayByDate';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import {
  PaymentsOverviewQuery,
  PaymentsOverviewQueryVariables,
  PaymentsOverviewQuery_account_autopay,
  PaymentsOverviewQuery_account_payments,
} from './types/PaymentsOverviewQuery';
import { Notification } from '@missionlane/compass-ui';
import PageWrapper from 'components/App/PageWrapper';
import { formatCardLast4 } from 'utils/formatters';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { AccountBreadcrumbs } from 'components/Account/AccountBreadcrumbs';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { LoadingSpinnerPage } from 'components/General/LoadingSpinner';

export const PAYMENTS_OVERVIEW_QUERY = gql`
  query PaymentsOverviewQuery(
    $accountId: String!
    $fromDate: String!
    $toDate: String!
  ) {
    account(accountId: $accountId) {
      id
      autopay {
        ...AutopayFields
      }
      upcomingPayments {
        ...PaymentFields
      }
      payments(fromDate: $fromDate, toDate: $toDate) {
        ...PaymentFields
      }
      statuses {
        isPastDue
        isBankrupt
        isPaymentPlanEligible
        isChargedOff
      }
      cardDetails {
        last4
      }
    }
  }
  ${PAYMENT_FIELDS}
  ${AUTOPAY_FIELDS}
`;

interface ScheduledPaymentsProps {
  upcomingPayments?: ScheduledPayment[];
  autopay?: PaymentsOverviewQuery_account_autopay[];
  isPaymentPlanEligible: boolean;
  onClick: () => void;
}

const ScheduledPayments = ({
  upcomingPayments,
  autopay,
  isPaymentPlanEligible,
  onClick,
}: ScheduledPaymentsProps) => {
  if (upcomingPayments === undefined || autopay === undefined) {
    return (
      <>
        <div className="fw7 ink mb3">Scheduled Payments</div>
        <Notification level="warning">
          Sorry, we're having trouble showing your autopay and future payments.
          Please check back soon.
        </Notification>
      </>
    );
  }

  const scheduledAutopay =
    autopay[0] && convertAutopayToScheduledPayment(autopay[0]);
  const payments = upcomingPayments.concat(scheduledAutopay || []);
  const scheduledPaymentItems = sortArrayByDate(payments, 'asc');

  return (
    <>
      <div className="fw7 ink">Scheduled Payments</div>
      <PaymentsOverviewItems payments={scheduledPaymentItems} />
      <div className="light-ink pl2">
        Payments can be canceled up until 11:59 p.m. ET one day before it’s
        scheduled.
      </div>
      {isPaymentPlanEligible && (
        <p className="light-ink pl2 underline pointer" onClick={onClick}>
          Don&rsquo;t see a recently scheduled payment or autopay?
        </p>
      )}
    </>
  );
};

interface PaymentHistoryProps {
  payments?: PaymentsOverviewQuery_account_payments[];
  onClick: () => void;
}
const PaymentHistory = ({ payments, onClick }: PaymentHistoryProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  if (payments === undefined) {
    return (
      <>
        <div className="fw7 ink mt2 mb3">Payment History</div>
        <Notification level="warning">
          Sorry, we're having trouble showing your payment history. Please check
          back soon.
        </Notification>
      </>
    );
  }
  const historicalPayments = payments
    .filter((payment) => payment.state === ActivityState.POSTED)
    .slice(0, 5);

  if (!historicalPayments.length) {
    return null;
  }

  return (
    <div>
      <div className="fw7 ink mt2">Payment History</div>
      <PaymentsOverviewItems payments={historicalPayments} />

      <NextLink
        className="bb b--ink-10 bw1 pb3"
        onClick={onClick}
        trackingName="More payment history"
        trackingProperties={customerAndAccountIds}
      >
        More payment history
      </NextLink>
    </div>
  );
};

const PaymentsOverview = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const [isMorePaymentHistoryModalOpen, setIsMorePaymentHistoryModalOpen] =
    useState(false);
  const [
    isDontSeeScheduledPaymentsAlertOpen,
    setIsDontSeeScheduledPaymentsAlertOpen,
  ] = useState(false);

  const { data, loading } = useAccountIdQuery<
    PaymentsOverviewQuery,
    PaymentsOverviewQueryVariables
  >(PAYMENTS_OVERVIEW_QUERY, {
    variables: {
      // fetch 3 months of payments
      fromDate: dayjs().subtract(3, 'months').format('YYYY-MM-DD'),
      toDate: dayjs().format('YYYY-MM-DD'),
    },
  });

  const { account } = data || {};

  const {
    payments,
    upcomingPayments = [],
    autopay,
    statuses,
    cardDetails,
  } = account || {};

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Payments Overview', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  function openScheduledPaymentsModal() {
    setIsDontSeeScheduledPaymentsAlertOpen(true);
  }
  function closeScheduledPaymentsModal() {
    setIsDontSeeScheduledPaymentsAlertOpen(false);
  }

  function openMorePaymentHistoryModal() {
    setIsMorePaymentHistoryModalOpen(true);
  }
  function closeMorePaymentHistoryModal() {
    setIsMorePaymentHistoryModalOpen(false);
  }

  if (loading) return <LoadingSpinnerPage />;

  const pageTitle = showMulticardExperience
    ? {
        primaryText: 'Payments',
        secondaryText: formatCardLast4(cardDetails?.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <div id="payments-overview" className="sans-serif lh-copy pb6">
        {!showMulticardExperience && (
          <FlowHeader
            className="pb3 pb5-l"
            header="Payments"
            linkComponent={<PreviousLink />}
          />
        )}
        <AccountBreadcrumbs items={[{ text: 'Payments' }]} />
        <div className="flex-l pb3 pb5-l">
          <div className="w-50-l pr5-l">
            <PaymentKard
              showScheduledPaymentsLink={false}
              showPaymentsLinks={false}
            />
          </div>
          <div className="w-40-l pl5-l">
            <PaymentsOverviewLinks
            isPastDue={!!statuses?.isPastDue}
              isPaymentPlanEligible={!!statuses?.isPaymentPlanEligible}
              isBankrupt={!!statuses?.isBankrupt}
              isChargedOff={!!statuses?.isChargedOff}
              autopay={autopay}
            />
          </div>
        </div>
        <div className="mt4 mt0-l">
          <ScheduledPayments
            upcomingPayments={upcomingPayments}
            autopay={autopay}
            isPaymentPlanEligible={!!statuses?.isPaymentPlanEligible}
            onClick={openScheduledPaymentsModal}
          />
        </div>

        <div className="mt4">
          <PaymentHistory
            payments={payments}
            onClick={openMorePaymentHistoryModal}
          />
        </div>
        <DontSeeScheduledPaymentsAlert
          isOpen={isDontSeeScheduledPaymentsAlertOpen}
          onClose={closeScheduledPaymentsModal}
          isChargedOff={!!statuses?.isChargedOff}
        />
        <MorePaymentHistoryModal
          isOpen={isMorePaymentHistoryModalOpen}
          onClose={closeMorePaymentHistoryModal}
        />
      </div>
    </PageWrapper>
  );
};

export default PaymentsOverview;
