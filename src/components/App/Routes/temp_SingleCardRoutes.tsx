import { useEffect } from 'react';
import { Redirect, Switch } from 'react-router-dom';
import ChangeAddressFeature from '../../ChangeAddress/ChangeAddressFeature';
import CancelPayment from 'components/CancelPayment/CancelPayment';
import CancelAutoPay from 'components/Autopay/CancelAutoPay/CancelAutoPay';
import AddBankAccount from 'components/BankAccount/AddBankAccount/AddBankAccountFlow';

import MakePayment from 'components/MakePayment/MakePayment';
import { LoadingPage } from 'components/General/Loading';
import PrivateRoute from 'components/General/PrivateRoute';
import PaymentsOverview from 'components/PaymentsOverview/PaymentsOverview';
import AddAutoPayFormRouter from 'components/Autopay/AddAutoPay/AddAutoPayFormRouter';
import ModifyAutoPayFormRouter from 'components/Autopay/ModifyAutoPay/ModifyAutoPayFormRouter';
import ManageAutoPay from 'components/Autopay/ManageAutoPay/ManageAutoPay';
import { BugsnagClient } from 'components/General/Bugsnag';
import ActivationFeature from 'components/Activation/ActivationFeature';
import UpdateIncomeFeature from 'components/UpdateIncome/UpdateIncomeFeature';

import { useLDClient } from 'launchdarkly-react-client-sdk';
import { useOktaAuth } from '@okta/okta-react';
import { gql } from '@apollo/client';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { useAccount } from 'components/Auth/AccountContext';
import { NoAccountDashboard } from 'components/AccountSummaryPage/Dashboard/OnboardingDashboards';
import {
  ZendeskExternalRoute,
  KatabatExternalRoute,
} from 'components/ExternalRoutes';
import PageWrapper from '../PageWrapper';
import { PrivateRoutesQuery } from './types/PrivateRoutesQuery';
import MfaFeature from '../../MFA/MfaFeature/MfaFeature';
import { ModifyPinFeature } from 'components/ModifyPINPage';
import PlaidOAuth from 'components/Plaid/PlaidOAuth';
import PayWithCard from 'components/MakePayment/PayWithCard/PayWithCard';
import Pay from 'components/Pay/Pay';
import AccountDetailsPage from 'components/AccountDetailsPage';
import { identifyLDUser } from '../helpers/identifyLDUser';
import AccountSummaryPage from 'components/AccountSummaryPage/AccountSummaryPage';
import { CompatRoute } from 'react-router-dom-v5-compat';
import ChangePhonePage from '../../ChangePhonePage/ChangePhonePage';

const PRIVATE_ROUTES_QUERY = gql`
  query PrivateRoutesQuery($accountId: String!) {
    customer {
      id
      contactInfo {
        email
      }
    }
    account(accountId: $accountId) {
      id
      statuses {
        isPaymentPlanEligible
        hasAppFraud
        isBankrupt
        isChargedOff
        isDebitEligible
      }
      balanceInfo {
        currentBalance
      }
    }
  }
`;

/** SingleCardRoutes is used only for the pre-multicard experience */
export const SingleCardRoutes = () => {
  let ldClient = useLDClient();
  const { authState } = useOktaAuth();
  const { accountLoading, accountId, accountError } = useAccount();
  const { data, loading } = useAccountIdQuery<PrivateRoutesQuery>(
    PRIVATE_ROUTES_QUERY,
    {
      errorPolicy: 'all',
    },
  );

  const { customer, account } = data || {};
  const { balanceInfo, statuses } = account || {};

  useEffect(() => {
    if (customer) {
      BugsnagClient.setUser(
        customer.id,
        customer.contactInfo.email || 'Customer email is not defined',
      );
      identifyLDUser(ldClient, customer);
    }
  }, [customer?.id]);

  const canMakePayment =
    !!balanceInfo?.currentBalance &&
    !statuses?.hasAppFraud &&
    !statuses?.isChargedOff;

  const canScheduleAutopay =
    statuses?.isPaymentPlanEligible === false &&
    statuses?.isBankrupt === false &&
    !statuses?.isChargedOff;

  const isUninitiatedInTsys =
    authState?.isAuthenticated &&
    !accountLoading &&
    !accountError &&
    !accountId;

  if (loading) {
    return <LoadingPage />;
  }

  if (isUninitiatedInTsys) {
    return (
      <PageWrapper>
        <NoAccountDashboard />
      </PageWrapper>
    );
  }

  return (
    <Switch>
      {/* customer routes */}
      <PrivateRoute
        exact
        path="/change-address"
        available
        component={ChangeAddressFeature}
      />
      <PrivateRoute
        exact
        path="/change-phone"
        available
        component={ChangePhonePage}
      />
      <PrivateRoute
        exact
        path="/update-income"
        available
        component={UpdateIncomeFeature}
      />
      <PrivateRoute
        exact
        path="/zendesk"
        available
        component={ZendeskExternalRoute}
      />
      <PrivateRoute
        exact
        path="/funding-account-validation"
        available
        component={PlaidOAuth}
      />
      <PrivateRoute
        exact
        path="/plaid-login-clip-oauth"
        available
        component={PlaidOAuth}
      />
      <PrivateRoute
        exact
        path="/katabat"
        available
        component={KatabatExternalRoute}
      />
      <PrivateRoute exact path="/verify" available component={MfaFeature} />
      <PrivateRoute
        exact
        path="/add-bank-account"
        available={!statuses?.hasAppFraud}
        component={AddBankAccount}
      />
      <PrivateRoute
        exact
        path="/funding-account-validation"
        available
        component={PlaidOAuth}
      />

      {/* account routes */}
      <PrivateRoute exact available path="/" component={AccountSummaryPage} />
      <CompatRoute
        exact
        path="/modify-pin"
        available
        component={ModifyPinFeature}
      />
      <PrivateRoute
        exact
        available
        path="/details"
        component={AccountDetailsPage}
      />
      <CompatRoute
        exact
        path="/activate"
        available
        component={ActivationFeature}
      />

      {/* payments routes */}
      <PrivateRoute
        exact
        path="/payments/pay/make-ach-payment"
        available={canMakePayment}
        component={MakePayment}
      />
      <PrivateRoute
        exact
        path="/payments/pay"
        available={statuses?.isDebitEligible ?? false}
        redirect="/payments/pay/make-ach-payment"
        component={Pay}
      />
      <PrivateRoute
        exact
        path="/payments/pay/make-card-payment"
        available={statuses?.isDebitEligible ?? false}
        component={PayWithCard}
      />
      <PrivateRoute
        exact
        path="/payments"
        available={!statuses?.hasAppFraud}
        component={PaymentsOverview}
      />
      <CompatRoute
        exact
        path="/payments/cancel-payment/:id"
        component={CancelPayment}
      />
      <PrivateRoute
        exact
        path="/payments/add-auto-pay"
        available={canScheduleAutopay}
        component={AddAutoPayFormRouter}
      />
      <PrivateRoute
        exact
        path="/payments/modify-auto-pay"
        available={canScheduleAutopay}
        component={ModifyAutoPayFormRouter}
      />
      <PrivateRoute
        exact
        path="/payments/manage-auto-pay"
        available={canScheduleAutopay}
        component={ManageAutoPay}
      />
      {canScheduleAutopay && (
        // CompatRoute gives us access to React Router v6 useParams hook
        <CompatRoute
          exact
          path="/payments/cancel-auto-pay"
          component={CancelAutoPay}
        />
      )}
      {/* there is a comms email which links to /add-auto-pay.
       * Redirect users to /payments/add-auto-pay to avoid breaking email link
       */}
      <Redirect from="/add-auto-pay" to="/payments/add-auto-pay" />

      <Redirect to="/" />
    </Switch>
  );
};
