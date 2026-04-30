import dayjs from 'dayjs';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import PaymentsOverviewItems from './PaymentsOverviewItems';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import Modal from '../General/Modal';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { gql } from '@apollo/client';
import PAYMENT_FIELDS from 'queries/PaymentFieldsFragment';
import {
  PaymentHistoryModalQuery,
  PaymentHistoryModalQueryVariables,
} from './types/PaymentHistoryModalQuery';
import LoadingSpinner from 'components/General/LoadingSpinner';

const PAYMENT_HISTORY_MODAL_QUERY = gql`
  query PaymentHistoryModalQuery(
    $accountId: String!
    $fromDate: String!
    $toDate: String!
  ) {
    account(accountId: $accountId) {
      id
      payments(fromDate: $fromDate, toDate: $toDate) {
        ...PaymentFields
      }
    }
  }
  ${PAYMENT_FIELDS}
`;

const Content = () => {
  const { data, loading } = useAccountIdQuery<
    PaymentHistoryModalQuery,
    PaymentHistoryModalQueryVariables
  >(PAYMENT_HISTORY_MODAL_QUERY, {
    variables: {
      // fetch 1 year of payments
      fromDate: dayjs().subtract(1, 'year').format('YYYY-MM-DD'),
      toDate: dayjs().format('YYYY-MM-DD'),
    },
  });

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      <h3>Payment History</h3>
      <PaymentsOverviewItems payments={data?.account?.payments || []} />
    </div>
  );
};
interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const MorePaymentHistoryModal = ({ isOpen, onClose }: Props) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <BugsnagErrorBoundary
      FallbackComponent={() => <GenericFallbackFull className="h-75-ns" />}
    >
      <Content />
    </BugsnagErrorBoundary>
  </Modal>
);

export default MorePaymentHistoryModal;
