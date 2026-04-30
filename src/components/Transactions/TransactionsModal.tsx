import GenericFallbackFull from '../GenericFallbacks/GenericFallbackFull';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import Modal from '../General/Modal';
import TransactionList from './TransactionList';
import { ACTIVITIES_FIELDS } from './TransactionItem';
import { gql } from '@apollo/client';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import dayjs from 'dayjs';
import Loading from 'components/General/Loading';
import {
  TransactionsModalQuery,
  TransactionsModalQueryVariables,
} from './types/TransactionsModalQuery';

const TRANSACTIONS_MODAL_QUERY = gql`
  query TransactionsModalQuery(
    $accountId: String!
    $fromDate: String
    $toDate: String
  ) {
    account(accountId: $accountId) {
      id
      activities(fromDate: $fromDate, toDate: $toDate) {
        ...ActivitiesFields
      }
    }
  }
  ${ACTIVITIES_FIELDS}
`;

const TransactionHistory = () => {
  const { data, loading } = useAccountIdQuery<
    TransactionsModalQuery,
    TransactionsModalQueryVariables
  >(TRANSACTIONS_MODAL_QUERY, {
    variables: {
      // fetch 1 year of transactions
      fromDate: dayjs().subtract(1, 'year').format('YYYY-MM-DD'),
      toDate: dayjs().format('YYYY-MM-DD'),
    },
  });

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="ph3">
      <h3>Transactions</h3>
      <TransactionList
        transactions={data?.account?.activities || []}
        noTransactionsMessage="You don't have any recent transactions."
      />
    </div>
  );
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const TransactionsModal = ({ isOpen, onClose }: Props) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <BugsnagErrorBoundary
        FallbackComponent={() => <GenericFallbackFull className="h-75-ns" />}
      >
        <TransactionHistory />
      </BugsnagErrorBoundary>
    </Modal>
  );
};

export default TransactionsModal;
