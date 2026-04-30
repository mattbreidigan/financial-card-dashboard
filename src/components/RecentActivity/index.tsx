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
  ActivitiesQuery,
  ActivitiesQueryVariables,
} from './types/ActivitiesQuery';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { ACTIVITIES_FIELDS } from 'components/Transactions/TransactionItem';
import KardHeading from 'components/Kard/KardHeading';
import NextLink from 'components/General/__deprecated__/NextLinkV5';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import TrackingLink from 'components/General/__deprecated__/TrackingLinkV5';
import { Icon, Spacer } from '@missionlane/compass-ui';

const NUMBER_OF_TRANSACTIONS_TO_DISPLAY = 5;

const ACTIVITIES_QUERY = gql`
  query ActivitiesQuery($accountId: String!) {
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

const RecentActivity = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { data, loading } = useAccountIdQuery<
    ActivitiesQuery,
    ActivitiesQueryVariables
  >(ACTIVITIES_QUERY);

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
        <KardHeading>Recent activity</KardHeading>
        <div className="pt1-l">
          <TrackingLink
            className="inline-flex items-center pt0 lh-copy"
            trackingName="Open Statements"
            trackingProperties={customerAndAccountIds}
            onClick={() => setIsStatementsModalOpen(true)}
          >
            Statements
            <Spacer size="xs" />
            <Icon name="document" color="blue" />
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
          <NextLink onClick={openMoreTransactionsModal}>
            See all activity
          </NextLink>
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

const BoundRecentActivity = () => (
  <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
    <RecentActivity />
  </BugsnagErrorBoundary>
);

export default BoundRecentActivity;
