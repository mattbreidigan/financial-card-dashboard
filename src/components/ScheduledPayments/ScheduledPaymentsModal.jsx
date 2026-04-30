import { useEffect } from 'react';
import ScheduledPayments from './index';
import Modal from '../General/Modal';
import { gql } from '@apollo/client';
import PAYMENT_FIELDS from '../../queries/PaymentFieldsFragment';
import AUTOPAY_FIELDS from '../../queries/AutopayFieldsFragment';
import Bugsnag from '@bugsnag/js';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import LoadingSpinner from 'components/General/LoadingSpinner';

const SCHEDULED_PAYMENTS_QUERY = gql`
  query ScheduledPaymentsQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        ...PaymentFields
      }
      autopay {
        ...AutopayFields
      }
    }
  }
  ${PAYMENT_FIELDS}
  ${AUTOPAY_FIELDS}
`;

const ScheduledPaymentsModalContent = ({ onClose }) => {
  const { data, loading } = useAccountIdQuery(SCHEDULED_PAYMENTS_QUERY);
  const { id, autopay = [], upcomingPayments = [] } = data?.account || {};

  useEffect(() => {
    if (autopay.length > 1) {
      Bugsnag.notify(`Account ${id} has more than one autopay`);
    }
  }, [autopay.length]);

  return (
    <>
      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          <ScheduledPayments
            upcomingPayments={upcomingPayments}
            autopay={autopay[0]}
            collapseOnMobile={false}
            onCancelClick={onClose}
            onManageAutopayClick={onClose}
            fromDashboard
          />
          <p>
            Payments can be canceled up until 11:59 p.m. ET one day before
            it&rsquo;s scheduled.
          </p>
        </>
      )}
    </>
  );
};

const ScheduledPaymentsModal = ({ isOpen, onClose }) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
      <ScheduledPaymentsModalContent onClose={onClose} />
    </BugsnagErrorBoundary>
  </Modal>
);

export default ScheduledPaymentsModal;
