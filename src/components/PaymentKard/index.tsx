import { Kard, KardFooter } from '@missionlane/react-shared-ui-library';
import cx from 'classnames';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';
import PaymentKardHeader from './PaymentKardHeader/PaymentKardHeader';
import { PaymentsOverviewLink } from '../Payments/PaymentsOverviewLink';
import PaymentKardBody from './PaymentKardBody';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import { gql } from '@apollo/client';
import ScheduledPaymentsModal from 'components/ScheduledPayments/ScheduledPaymentsModal';
import { useState } from 'react';
import PaymentKardAutoPayLink from './PaymentKardAutoPayLink';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { PAYMENT_KARD_HEADER_LEAD_NORMAL_FRAGMENT } from './PaymentKardHeader/PaymentKardHeaderLeadNormal';
import { PAYMENT_KARD_HEADER_LEAD_WARNING_FRAGMENT } from './PaymentKardHeader/PaymentKardHeaderLeadWarning';
import {
  PaymentKardQuery,
  PaymentKardQueryVariables,
} from './types/PaymentKardQuery';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import LoadingSpinner from 'components/General/LoadingSpinner';

export const PAYMENT_KARD_QUERY = gql`
  query PaymentKardQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        id
      }
      paymentPlanUrl
      statuses {
        isBankrupt
        isDelinquent
        isChargedOff
        isDebitEligible
        isPaymentPlanEligible
        hasAppFraud
      }
      paymentInfo {
        minimumDue
      }
      balanceInfo {
        currentBalance
      }
      autopay {
        id
      }
      ...PaymentKardHeaderLeadNormalFragment
      ...PaymentKardHeaderLeadWarningFragment
    }
  }
  ${PAYMENT_KARD_HEADER_LEAD_NORMAL_FRAGMENT}
  ${PAYMENT_KARD_HEADER_LEAD_WARNING_FRAGMENT}
`;

interface Props {
  showScheduledPaymentsLink: boolean;
  showPaymentsLinks?: boolean;
}

const PaymentKard = ({
  showScheduledPaymentsLink,
  showPaymentsLinks = true,
}: Props) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { data, loading } = useAccountIdQuery<
    PaymentKardQuery,
    PaymentKardQueryVariables
  >(PAYMENT_KARD_QUERY);
  const [isScheduledPaymentsModalOpen, setIsScheduledPaymentsModalOpen] =
    useState<boolean>(false);

  function openScheduledPaymentsModal() {
    setIsScheduledPaymentsModalOpen(true);
  }

  function closeScheduledPaymentsModal() {
    setIsScheduledPaymentsModalOpen(false);
  }

  const {
    statuses,
    upcomingPayments = [],
    paymentInfo,
    paymentPlanUrl,
    balanceInfo,
    autopay,
  } = data?.account || {};

  const isWarningState = statuses?.isChargedOff || statuses?.isDelinquent;

  return (
    <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
      <Kard id="payment-kard">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className={cx({ [`bg-yellow-20`]: isWarningState })}>
            <PaymentKardHeader
              pendingPaymentsCount={upcomingPayments.length}
              onShowScheduledPaymentsModal={openScheduledPaymentsModal}
              showScheduledPaymentsLink={showScheduledPaymentsLink}
              isWarningState={!!isWarningState}
              statuses={statuses}
              paymentInfo={paymentInfo}
              balanceInfo={balanceInfo}
            />

            <PaymentKardBody
              currentBalance={balanceInfo?.currentBalance}
              hasAppFraud={statuses?.hasAppFraud}
              paymentPlanUrl={paymentPlanUrl}
              isChargedOff={statuses?.isChargedOff}
              isDebitEligible={statuses?.isDebitEligible ?? false}
              isPaymentPlanEligible={statuses?.isPaymentPlanEligible}
              trackingProperties={customerAndAccountIds}
            />

            {showPaymentsLinks && (
              <KardFooter>
                <div className="flex flex-wrap justify-between nt2 nb2">
                  <PaymentsOverviewLink
                    trackingProperties={customerAndAccountIds}
                  />
                  {!statuses?.isChargedOff && (
                    <PaymentKardAutoPayLink
                      isPastDue={!!statuses?.isPastDue}
                      isBankrupt={!!statuses?.isBankrupt}
                      isPaymentPlanEligible={!!statuses?.isPaymentPlanEligible}
                      hasAutoPay={!!autopay?.length}
                    />
                  )}
                </div>
              </KardFooter>
            )}
          </div>
        )}
      </Kard>
      <ScheduledPaymentsModal
        isOpen={isScheduledPaymentsModalOpen}
        onClose={closeScheduledPaymentsModal}
      />
    </BugsnagErrorBoundary>
  );
};

export default PaymentKard;
