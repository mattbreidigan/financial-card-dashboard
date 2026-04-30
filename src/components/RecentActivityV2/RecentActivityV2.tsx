import { useState } from 'react';
import {
  Kard,
  KardBody,
  KardHeader,
  KardFooter,
} from '@missionlane/react-shared-ui-library';
import { TrackService } from 'services';
import GenericFallbackKard from '../GenericFallbacks/GenericFallbackKard';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import Loading from 'components/General/Loading';
import { gql } from '@apollo/client';

import StatementsModal from '../StatementsModal';
import TransactionList from '../Transactions/TransactionList';
import TransactionsModal from '../Transactions/TransactionsModal';
import {
  ActivitiesQueryV2,
  ActivitiesQueryV2Variables,
} from './types/ActivitiesQueryV2';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { ACTIVITIES_FIELDS } from 'components/Transactions/TransactionItem';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { H4, Icon, Spacer } from '@missionlane/compass-ui';
import TrackingLink from 'components/General/TrackingLink';

const NUMBER_OF_TRANSACTIONS_TO_DISPLAY = 5;

export const ACTIVITIES_QUERY_V2 = gql`
  query ActivitiesQueryV2($accountId: String!) {
    account(accountId: $accountId) {
      id
      activities {
        # fetches 1mo activities by default
        ...ActivitiesFields
      }
    }
  }
  ${ACTIVITIES_FIELDS}
`;

const RecentActivityV2 = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { data, loading } = useAccountIdQuery<
    ActivitiesQueryV2,
    ActivitiesQueryV2Variables
  >(ACTIVITIES_QUERY_V2);

  const [isMoreTransactionsModalOpen, setIsMoreTransactionsModalOpen] =
    useState(false);
  const [isStatementsModalOpen, setIsStatementsModalOpen] = useState(false);

  function closeStatementsModal() {
    TrackService.click('Close Statements', customerAndAccountIds);
    setIsStatementsModalOpen(false);
  }

  function closeMoreTransactionsModal() {
    TrackService.click('Close More Transactions', customerAndAccountIds);
    setIsMoreTransactionsModalOpen(false);
  }

  function openMoreTransactionsModal() {
    TrackService.click('Open More Transactions', customerAndAccountIds);
    setIsMoreTransactionsModalOpen(true);
  }

  if (loading) {
    return <Loading />;
  }

  return (
    <Kard>
      <KardHeader className="flex justify-between items-start">
        <H4>Recent activity</H4>
        <div className="pt1-l">
          <TrackingLink
            trackingName={'Open Statements'}
            trackingProperties={customerAndAccountIds}
            onClick={() => setIsStatementsModalOpen(true)}
          >
            <div className="inline-flex items-center">
              Statements
              <Spacer size="xs" />
              <Icon name="document" color="blue" />
            </div>
          </TrackingLink>
        </div>
      </KardHeader>
      <KardBody className="nested-list-reset">
        <TransactionList
          showDividers
          transactions={data?.account?.activities}
          numberToShow={NUMBER_OF_TRANSACTIONS_TO_DISPLAY}
          noTransactionsMessage="No activity yet."
          noTransactionsMessageClasses="mt4"
        />
      </KardBody>
      <KardFooter>
        <div className="flex flex-wrap justify-end nt4 nb2">
          <TrackingLink
            onClick={openMoreTransactionsModal}
            trackingName={'See all activity'}
            trackingProperties={customerAndAccountIds}
          >
            See all activity
          </TrackingLink>
        </div>
      </KardFooter>
      <StatementsModal
        isOpen={isStatementsModalOpen}
        onClose={closeStatementsModal}
      />
      <TransactionsModal
        isOpen={isMoreTransactionsModalOpen}
        onClose={closeMoreTransactionsModal}
      />
    </Kard>
  );
};

const BoundRecentActivityV2 = () => (
  <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
    <RecentActivityV2 />
  </BugsnagErrorBoundary>
);

export default BoundRecentActivityV2;
