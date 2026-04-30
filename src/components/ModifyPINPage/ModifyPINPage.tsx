import { AccountBreadcrumbs } from 'components/Account/AccountBreadcrumbs';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import PageWrapper from 'components/App/PageWrapper';
import { useEffect } from 'react';
import { Navigate, useLocation } from 'react-router-dom-v5-compat';
import TrackService from 'services/TrackService/TrackService';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { ModifyPINForm } from './ModifyPINForm';
import { ModifyPINSuccess } from './ModifyPINSuccess';

const PAGE_NAME = 'Change PIN';

const breadcrumbs = [
  { text: 'Account details', link: '../details' },
  { text: PAGE_NAME },
];

const ModifyPINPage = () => {
  const { customerId, accountId } = useCustomerAndAccountIdentifiers();
  const location = useLocation();
  const pageTitle = useAccountPageTitle(PAGE_NAME);

  /** To prevent URL manipulation, we check for the prevPath state. If not present or doesn't
   * match the current modify-pin path, we can assume the user attempted to directly navigate to
   * modify-pin?success=true, and we will redirect them back to the Form Page instead
   */
  const successFromFormPath = location.state?.prevPath === location.pathname;
  const showSuccessMessage = location.search.includes('success=true');

  useEffect(() => {
    if (customerId) {
      const segmentTrackingProperties = { customerId, accountId };
      if (showSuccessMessage && successFromFormPath) {
        TrackService.page(`${PAGE_NAME} Success`, segmentTrackingProperties);
      } else {
        TrackService.page(PAGE_NAME, segmentTrackingProperties);
      }
    }
  }, [showSuccessMessage, customerId]);

  if (showSuccessMessage && !successFromFormPath) {
    // navigate back to the base url `modify-pin`
    return <Navigate to="." />;
  }

  return (
    <PageWrapper greyBackground pageTitle={pageTitle}>
      <AccountBreadcrumbs items={breadcrumbs} />
      {showSuccessMessage ? <ModifyPINSuccess /> : <ModifyPINForm />}
    </PageWrapper>
  );
};

export default ModifyPINPage;
