import { gql, useQuery } from '@apollo/client';
import { useOktaAuth } from '@okta/okta-react';
import { NoAccountDashboard } from 'components/AccountSummaryPage/Dashboard/OnboardingDashboards';
import { BugsnagClient } from 'components/General/Bugsnag';
import { LoadingPage } from 'components/General/Loading';
import HomePage from 'components/HomePage/HomePage';
import { useFlags, useLDClient } from 'launchdarkly-react-client-sdk';
import { useEffect } from 'react';
import { AccountRoutes } from './AccountRoutes';
import PageWrapper from '../PageWrapper';
import { CustomerRoutesQuery } from './types/CustomerRoutesQuery';
import { identifyLDUser } from '../helpers/identifyLDUser';
import { CustomerRoutes } from './CustomerRoutes';
import { Navigate, Route, Routes } from 'react-router-dom-v5-compat';
import { AccountProvider } from 'components/Auth/AccountContext';
import CustomerInitializer from '../CustomerInitializer';
import { SingleCardRoutes } from './temp_SingleCardRoutes';
import * as Braze from '@braze/web-sdk';
import AccountInformationProvider from 'components/AccountInformation/AccountInformationProvider';
import * as FullStory from '@fullstory/browser';

const CUSTOMER_ROUTES_QUERY = gql`
  query CustomerRoutesQuery {
    customer {
      id
      contactInfo {
        email
        firstName
        lastName
      }
      accounts {
        id
      }
    }
  }
`;

/** CustomerRoutes is used only for the multicard experience */
export const AuthenticatedRoutes = () => {
  const { showMulticardExperience } = useFlags();
  let ldClient = useLDClient();
  const { authState } = useOktaAuth();

  const { data, loading } = useQuery<CustomerRoutesQuery>(
    CUSTOMER_ROUTES_QUERY,
    {
      errorPolicy: 'all',
    },
  );

  const { customer } = data || {};
  const { accounts = [] } = customer || {};

  // This feels like a weird place to do these tracking identification updates
  // maybe we can move them to the login flow?
  useEffect(() => {
    if (customer) {
      BugsnagClient.setUser(
        customer.id,
        customer.contactInfo.email || 'Customer email is not defined',
      );
      identifyLDUser(ldClient, customer);
      Braze.changeUser(customer.id);
      FullStory.identify(customer.id);
      FullStory.setUserVars({
        email: customer.contactInfo.email || 'Customer email is not defined',
      });
    }
  }, [customer?.id]);

  if (loading) {
    return <LoadingPage />;
  }

  const noAccountsFound = authState?.isAuthenticated && !accounts.length;

  if (noAccountsFound) {
    return (
      <PageWrapper>
        <NoAccountDashboard />
      </PageWrapper>
    );
  }

  if (showMulticardExperience) {
    const hasOneAccount = accounts.length === 1;

    return (
      <Routes>
        <Route
          index
          element={
            hasOneAccount ? (
              <Navigate
                replace={true}
                to={`/account/${accounts[0].id}/summary`}
              />
            ) : (
              <HomePage />
            )
          }
        />

        <Route
          path="/account/:accountId/*"
          element={
            <AccountProvider>
              <AccountInformationProvider>
                <AccountRoutes />
              </AccountInformationProvider>
            </AccountProvider>
          }
        />
        <Route path="/*" element={<CustomerRoutes />} />
      </Routes>
    );
  }

  return (
    <CustomerInitializer>
      {(initializedAccountId) => (
        <AccountProvider initializedAccountId={initializedAccountId}>
          <AccountInformationProvider>
            <SingleCardRoutes />
          </AccountInformationProvider>
        </AccountProvider>
      )}
    </CustomerInitializer>
  );
};
