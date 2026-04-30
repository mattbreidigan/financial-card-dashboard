import { Kard } from '@missionlane/react-shared-ui-library';
import cx from 'classnames';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';
import PaymentKardHeaderV2 from './PaymentKardHeaderV2';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import { gql } from '@apollo/client';
import ScheduledPaymentsModal from 'components/ScheduledPayments/ScheduledPaymentsModal';
import { useState } from 'react';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import Loading from 'components/General/Loading';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import {
  PaymentKardQueryV2,
  PaymentKardQueryV2Variables,
} from './types/PaymentKardQueryV2';
import PaymentKardBodyV2 from './PaymentKardBodyV2';
import PaymentKardFooter from './PaymentKardFooter';
import PaymentKardSettled from './PaymentKardSettled';
import PaymentKardRecoveries from './PaymentKardRecoveries';
import { usePastDueStatuses } from 'utils/hooks/usePastDueStatuses';

export enum BucketStatus {
  BUCKET_1 = 'BUCKET_1',
  BUCKET_2_TO_5 = 'BUCKET_2_TO_5',
  BUCKET_6 = 'BUCKET_6',
  EMPTY = '',
}

export const PAYMENT_KARD_QUERY_V2 = gql`
  query PaymentKardQueryV2($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        id
        amount
        date
      }
      autopay {
        id
        amount
        nextPaymentDate
      }
    }
  }
`;

const PaymentKardV2 = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const {
    status: {
      isBankrupt,
      isBucket1,
      isBucket2to5,
      isBucket6,
      isChargedOff,
      isDebitEligible,
      isDelinquent,
      isPastDue,
      isPaymentPlanEligible,
      isSettled,
      isRecoveries,
      minimumDue,
      nextStatementCloseDate,
      pastDueBalance,
      paymentPlanURL,
      printDueDate,
    },
  } = usePastDueStatuses();
  const { data, loading } = useAccountIdQuery<
    PaymentKardQueryV2,
    PaymentKardQueryV2Variables
  >(PAYMENT_KARD_QUERY_V2);
  const [isScheduledPaymentsModalOpen, setIsScheduledPaymentsModalOpen] =
    useState<boolean>(false);

  function openScheduledPaymentsModal() {
    setIsScheduledPaymentsModalOpen(true);
  }

  function closeScheduledPaymentsModal() {
    setIsScheduledPaymentsModalOpen(false);
  }

  const { upcomingPayments = [], autopay } = data?.account || {};

  const isWarningState = isChargedOff || isDelinquent;

  const showAutopayLink =
    isPaymentPlanEligible ||
    isBankrupt ||
    isChargedOff ||
    autopay === undefined ||
    (isPastDue && !autopay.length);

  let getPastDueStatus = (): BucketStatus => {
    if (isBucket1) {
      return BucketStatus.BUCKET_1;
    }
    if (isBucket2to5) {
      return BucketStatus.BUCKET_2_TO_5;
    }
    if (isBucket6) {
      return BucketStatus.BUCKET_6;
    }
    return BucketStatus.EMPTY;
  };

  const getPaymentKard = () => {
    if (isSettled) return <PaymentKardSettled />;
    if (isRecoveries) {
      return (
        <PaymentKardRecoveries
          paymentPlanUrl={paymentPlanURL}
          trackingProperties={customerAndAccountIds}
        />
      );
    }
    // Default Kard
    return (
      <div className="flex flex-row">
        <div className={cx('w-100', { [`bg-yellow-20`]: isWarningState })}>
          <PaymentKardHeaderV2
            isPastDue={isPastDue}
            minimumDue={minimumDue}
            pastDueBalance={pastDueBalance}
          />
          <PaymentKardBodyV2
            minimumDue={minimumDue}
            printDueDate={printDueDate}
            upcomingPayments={upcomingPayments}
            onUpcomingPaymentsLinkClick={openScheduledPaymentsModal}
            cycleDate={nextStatementCloseDate}
            pastDueBalance={pastDueBalance}
            pastDueStatus={getPastDueStatus()}
          />
          <PaymentKardFooter
            trackingProperties={customerAndAccountIds}
            disableAutopayLink={showAutopayLink}
            autopayOn={!!autopay?.length}
            isDebitEligible={!!isDebitEligible}
            isPastDue={isPastDue}
          />
        </div>
      </div>
    );
  };

  return (
    <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
      <Kard id="payment-kard">{loading ? <Loading /> : getPaymentKard()}</Kard>
      <ScheduledPaymentsModal
        isOpen={isScheduledPaymentsModalOpen}
        onClose={closeScheduledPaymentsModal}
      />
    </BugsnagErrorBoundary>
  );
};

export default PaymentKardV2;
