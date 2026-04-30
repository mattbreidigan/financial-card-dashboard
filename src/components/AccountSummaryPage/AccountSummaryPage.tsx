import { gql } from '@apollo/client';
import GenericFallbackFull, {
  GenericFallbackFullPage,
} from 'components/GenericFallbacks/GenericFallbackFull';
import Loading from 'components/General/Loading';
import { TrackService } from 'services';
import { CardActivationFraudDashboard } from './Dashboard/OnboardingDashboards';
import Bugsnag from '@bugsnag/js';
import { IssuanceState, IssuanceType } from 'graphql/globalTypes';
import { AccountSummaryPageQuery } from './types/AccountSummaryPageQuery';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useEffect } from 'react';
import PageWrapper from 'components/App/PageWrapper';
import { useFlags } from 'launchdarkly-react-client-sdk';
import {
  getAccountSummaryPageTitle,
  getNewCardDashboardComponent,
  getReplacementCardDashboardComponent,
} from './helpers';
import { AccountBreadcrumbs } from '../Account/AccountBreadcrumbs';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import ChargedOffDashboard from './Dashboard/ChargedOffDashboard';

export const ACCOUNT_SUMMARY_PAGE_QUERY = gql`
  query AccountSummaryPageQuery($accountId: String!) {
    customer {
      id
      accounts {
        id
      }
      contactInfo {
        email
        firstName
      }
    }
    account(accountId: $accountId) {
      id
      statuses {
        hasAppFraud
        isChargedOff
      }
      cardDetails {
        last4
        issuanceType
        issuanceState
      }
    }
    accountDetails(accountId: $accountId) {
      id
      name
    }
  }
`;

const AccountSummaryPage = () => {
  const { showMulticardExperience, showHcrExperience, showCompassDash } =
    useFlags();
  const { loading, data } = useAccountIdQuery<AccountSummaryPageQuery>(
    ACCOUNT_SUMMARY_PAGE_QUERY,
    { errorPolicy: 'all' },
  );
  const { customer, account, accountDetails } = data || {};
  const { id: customerId, contactInfo, accounts } = customer || {};
  const { statuses, cardDetails, id: accountId } = account || {};
  const { issuanceType, issuanceState } = cardDetails || {};
  const { name } = accountDetails || {};
  useEffect(() => {
    if (customerId) {
      TrackService.identify(customerId, contactInfo?.email);
      TrackService.page('Account Summary', {
        customerId,
        accountId,
      });
    }
  }, [customerId]);

  // notify Bugsnag if there's a new IssuanceType that is not handled here
  useEffect(() => {
    if (
      issuanceType &&
      ![IssuanceType.NEW, IssuanceType.REPLACEMENT].includes(issuanceType)
    ) {
      Bugsnag.notify(
        `Card issuanceType ${issuanceType} is not handled in Dashboard`,
      );
    }
  }, [issuanceType]);

  // notify Bugsnag if there's a new IssuanceState that is not handled here
  useEffect(() => {
    if (
      issuanceState &&
      ![
        IssuanceState.PRE_MAILED,
        IssuanceState.MAILED,
        IssuanceState.DELAYED,
        IssuanceState.RETURNED,
        IssuanceState.ACTIVATED,
        IssuanceState.CANCELED,
      ].includes(issuanceState)
    ) {
      Bugsnag.notify(
        `Card issuanceState ${issuanceState} is not handled in Dashboard`,
      );
    }
  }, [issuanceState]);

  const hasMultipleAccounts = accounts && accounts.length > 1;
  const customerFirstName = contactInfo?.firstName;
  const isNewAndPremailed =
    issuanceType === IssuanceType.NEW &&
    issuanceState === IssuanceState.PRE_MAILED;

  const accountPageTitle = useAccountPageTitle(name || 'Visa');
  const pageTitle = getAccountSummaryPageTitle(
    isNewAndPremailed,
    !showMulticardExperience || !hasMultipleAccounts,
    customerFirstName,
    accountPageTitle,
  );

  let DashboardComponent: React.FunctionComponent;

  if (loading) {
    DashboardComponent = Loading;
  } else if (showHcrExperience && statuses?.isChargedOff && !showCompassDash) {
    DashboardComponent = ChargedOffDashboard;
  } else if (statuses?.hasAppFraud) {
    DashboardComponent = CardActivationFraudDashboard;
  } else if (issuanceType === IssuanceType.NEW) {
    DashboardComponent = getNewCardDashboardComponent(
      issuanceState,
      showCompassDash,
    );
  } else if (issuanceType === IssuanceType.REPLACEMENT) {
    DashboardComponent = getReplacementCardDashboardComponent(
      issuanceState,
      showCompassDash,
    );
  } else {
    DashboardComponent = GenericFallbackFull;
  }

  return (
    <PageWrapper
      pageTitle={loading ? undefined : pageTitle}
      greyBackground={showMulticardExperience}
    >
      {hasMultipleAccounts && <AccountBreadcrumbs />}
      <DashboardComponent />
    </PageWrapper>
  );
};

const BoundAccountSummaryPage = () => (
  <BugsnagErrorBoundary FallbackComponent={GenericFallbackFullPage}>
    <AccountSummaryPage />
  </BugsnagErrorBoundary>
);

export default BoundAccountSummaryPage;
