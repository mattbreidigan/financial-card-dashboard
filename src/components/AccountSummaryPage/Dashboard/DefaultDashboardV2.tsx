import { useFlags } from 'launchdarkly-react-client-sdk';
import { Masonry, MasonryPanel } from '@missionlane/react-shared-ui-library';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import UpdateIncomeKard from 'components/UpdateIncomeKard';
import Loading from 'components/General/Loading';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { AccountSummaryCardV2 } from 'components/AccountSummaryCardV2/AccountSummaryCardV2';
import { DefaultDashboardQuery } from './types/DefaultDashboardQuery';
import ContactSupportErrorPage from '../ContactSupportErrorPage';
import { useContext, useEffect } from 'react';
import { AccountInformationContext } from 'components/AccountInformation/AccountInformationProvider';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import PaymentKardV2 from 'components/PaymentKardV2/PaymentKardV2';
import RecentActivityV2 from 'components/RecentActivityV2/RecentActivityV2';
import CashFlowUnderwritingExperience from 'components/CashFlowUnderwritingExperience';
import CreditScore from 'components/CreditScore/CreditScore';
import EducationKard from 'components/Education';
import Help from 'components/Help';
import { MasonryColumn } from '@missionlane/react-shared-ui-library';
import { DEFAULT_DASHBOARD_QUERY } from './DefaultDashboard';

const DefaultDashboardV2 = () => {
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
  }, [refreshEnabled]);
  if (loading || acctInfoLoading) return <Loading />;
  const { accountDetails } = data || {};
  const { name, cardLast4, securedCardInfo } = accountDetails || {};
  const { availableCredit, currentBalance } = accountInformation || {};
  return (
    <>
      {promptForIncomeUpdate && <UpdateIncomeKard />}
      <Masonry className="flex ph0-l">
        <MasonryColumn className="w-50-ns w-100">
          <MasonryPanel className="pb3">
            <AccountSummaryCardV2
              headerLevel={'H3'}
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
          <MasonryPanel className="dn-ns db pb3">
            <PaymentKardV2 />
          </MasonryPanel>
          <MasonryPanel className="w-100 pb3">
            <RecentActivityV2 />
            <CashFlowUnderwritingExperience className="mv5" />
          </MasonryPanel>
          {showCreditScore && (
            <MasonryPanel className="dn-ns db w-100">
              <CreditScore className="mb3" />
            </MasonryPanel>
          )}
          <MasonryPanel className="dn-ns db w-100">
            <EducationKard />
            <Help className="mt5 mt3" />
          </MasonryPanel>
        </MasonryColumn>
        <MasonryColumn className="w-50 db-ns dn pl3-ns">
          <MasonryPanel className="pb3">
            <PaymentKardV2 />
          </MasonryPanel>
          {showCreditScore && (
            <MasonryPanel className="w-100">
              <CreditScore className="mb3" />
            </MasonryPanel>
          )}
          <MasonryPanel>
            <EducationKard />
            <Help className="mt5-l mt3" />
          </MasonryPanel>
        </MasonryColumn>
      </Masonry>
    </>
  );
};

const BoundDefaultDashboardBeta = () => (
  <BugsnagErrorBoundary FallbackComponent={ContactSupportErrorPage}>
    <DefaultDashboardV2 />
  </BugsnagErrorBoundary>
);
export default BoundDefaultDashboardBeta;
