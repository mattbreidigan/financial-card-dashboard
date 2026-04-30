import { useFlags } from 'launchdarkly-react-client-sdk';
import { Masonry, MasonryPanel } from '@missionlane/react-shared-ui-library';
import EducationKard from 'components/Education';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import Help from 'components/Help';
import PaymentKard from 'components/PaymentKard';
import RecentActivity from 'components/RecentActivity';
import UpdateIncomeKard from 'components/UpdateIncomeKard';
import { gql } from '@apollo/client';
import Loading from 'components/General/Loading';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { AccountSummaryCard } from 'components/AccountSummaryCard/AccountSummaryCard';
import { DefaultDashboardQuery } from './types/DefaultDashboardQuery';
import ContactSupportErrorPage from '../ContactSupportErrorPage';
import { useContext, useEffect } from 'react';
import { AccountInformationContext } from 'components/AccountInformation/AccountInformationProvider';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import CashFlowUnderwritingExperience from 'components/CashFlowUnderwritingExperience';
import CreditScore from 'components/CreditScore/CreditScore';

export const DEFAULT_DASHBOARD_QUERY = gql`
  query DefaultDashboardQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        id
      }
    }
    accountDetails(accountId: $accountId) {
      id
      name
      cardLast4
      securedCardInfo {
        currentAmount {
          value
        }
      }
    }
  }
`;

const DefaultDashboard = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  let { promptForIncomeUpdate, showCreditScore } = useFlags();
  const { data, loading } = useAccountIdQuery<DefaultDashboardQuery>(
    DEFAULT_DASHBOARD_QUERY,
    {
      errorPolicy: 'all',
    },
  );

  const {
    refreshEnabled,
    refresh,
    accountInformation,
    loading: acctInfoLoading,
    rtfTreatment,
  } = useContext(AccountInformationContext);

  useEffect(() => {
    if (refreshEnabled && !!refresh) {
      refresh({
        refetchInterval: 2000,
        refetches: 5,
      });
    }
  }, [refreshEnabled, refresh]);

  if (loading || acctInfoLoading) return <Loading />;

  const { account, accountDetails } = data || {};
  const { name, cardLast4, securedCardInfo } = accountDetails || {};

  const { availableCredit, currentBalance } = accountInformation || {};

  return (
    <>
      {promptForIncomeUpdate && <UpdateIncomeKard />}
      <Masonry className="w-100 ph3 ph0-l flex flex-column flex-wrap">
        <MasonryPanel className="w-50-l pr3-l mw-100 mb5 mv4-l">
          <AccountSummaryCard
            headerLevel={'H4'}
            availableCredit={availableCredit}
            cardName={name}
            cardLast4={cardLast4}
            currentBalance={currentBalance}
            securityDeposit={securedCardInfo?.currentAmount?.value}
            cardAction={{
              label: 'Account details',
              linkTo: '../details',
              tracking: {
                trackingName: 'Account Summary: Account details link',
                trackingProperties: customerAndAccountIds,
              },
            }}
            rtfTreatment={rtfTreatment}
          />
        </MasonryPanel>
        <MasonryPanel className="w-50-l pl3-l mb5 mt4-l">
          <PaymentKard
            showScheduledPaymentsLink={!!account?.upcomingPayments?.length}
            showPaymentsLinks={true}
          />
        </MasonryPanel>
        <MasonryPanel className="w-50-l pr3-l mw-100 mb5">
          <RecentActivity />
          <CashFlowUnderwritingExperience className="mv5" />
        </MasonryPanel>
        <MasonryPanel className="w-50-l pl3-l">
          {showCreditScore && <CreditScore />}
          <EducationKard />
          <Help className="mt5" />
        </MasonryPanel>
      </Masonry>
    </>
  );
};

const BoundDefaultDashboard = () => (
  <BugsnagErrorBoundary FallbackComponent={ContactSupportErrorPage}>
    <DefaultDashboard />
  </BugsnagErrorBoundary>
);

export default BoundDefaultDashboard;
