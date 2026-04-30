import AccountDetailsBody from './AccountDetailsBody';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import PreviousLink from 'components/General/PreviousLink';
import PageWrapper from 'components/App/PageWrapper';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useEffect } from 'react';
import { TrackService } from 'services';
import { AccountBreadcrumbs } from 'components/Account/AccountBreadcrumbs';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

const PAGE_NAME = 'Account details';

const breadcrumbs = [
  {
    text: PAGE_NAME,
  },
];

const AccountDetailsPage = () => {
  const { showMulticardExperience } = useFlags();
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  const pageTitle = useAccountPageTitle(PAGE_NAME);

  useEffect(() => {
    TrackService.page('Account details', customerAndAccountIds);
  }, []);

  return (
    <PageWrapper greyBackground pageTitle={pageTitle}>
      <BugsnagErrorBoundary FallbackComponent={GenericFallbackFull}>
        <div>
          {!showMulticardExperience && (
            <PreviousLink to="/" text="Back to dashboard" />
          )}
          <AccountBreadcrumbs items={breadcrumbs} />
          <AccountDetailsBody />
        </div>
      </BugsnagErrorBoundary>
    </PageWrapper>
  );
};

export default AccountDetailsPage;
