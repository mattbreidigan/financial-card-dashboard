import ChangeAddressFeature from 'components/ChangeAddress/ChangeAddressFeature';
import { ZendeskExternalRoute } from 'components/ExternalRoutes';
import PrivateRoute from 'components/General/PrivateRoute';
import MfaFeature from 'components/MFA/MfaFeature/MfaFeature';
import PlaidOAuth from 'components/Plaid/PlaidOAuth';
import UpdateIncomeFeature from 'components/UpdateIncome/UpdateIncomeFeature';
import AddBankAccount from 'components/BankAccount/AddBankAccount/AddBankAccountFlow';
import MyProfilePage from '../../MyProfile/MyProfilePage';
import ChangePhonePage from 'components/ChangePhonePage/ChangePhonePage';

export const CustomerRoutes = () => (
  <>
    <PrivateRoute exact path="/verify" available component={MfaFeature} />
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
      path="/add-bank-account"
      available
      // TODO statuses are an Account level value from TSYS - we don't know at this point (still in Customer context) if the customer has a charged off account
      // available={!statuses?.hasAppFraud}
      component={AddBankAccount}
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
      path="/zendesk"
      available
      component={ZendeskExternalRoute}
    />
    <PrivateRoute
      exact
      path="/my-profile"
      available
      component={MyProfilePage}
    />
  </>
);
