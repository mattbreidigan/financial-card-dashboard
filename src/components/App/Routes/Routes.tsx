import { Route, Switch } from 'react-router-dom';

import { LoadingPage } from 'components/General/Loading';
import { ForgotPasswordFlow, LoginFlow, Logout } from 'components/Auth';
import { ProtectedRoute } from '../../ProtectedRoute';
import { MfaEnterPage } from '../../MfaEnterPage';
import { MfaRequestPage } from '../../MfaRequestPage';
import { AuthenticatedRoutes } from './AuthenticatedRoutes';
import ThreeDSConfirmation from 'components/MakePayment/PayWithCard/ThreeDSConfirmation';
import LoginCallback from './LoginCallback';
import { useRiskAuth } from 'components/RiskAuthProvider';
import PrivateRoute from 'components/General/PrivateRoute';
import TestAccountSummaryPage from 'components/AccountSummaryPage/TestAccountSummaryPage';

const Routes = () => {
  const { isAuthenticated } = useRiskAuth();

  if (isAuthenticated === null) return <LoadingPage />;

  return (
    <Switch>
      <Route exact path="/summary/account" component={TestAccountSummaryPage} />
      <Route exact path="/signin" component={LoginFlow} />
      <Route path="/signin/callback">
        <LoginCallback loadingElement={<LoadingPage />} />
      </Route>
      <PrivateRoute
        exact
        path="/mfa/request"
        available={!isAuthenticated}
        component={MfaRequestPage}
      />
      <PrivateRoute
        exact
        path="/mfa/enter"
        available={!isAuthenticated}
        component={MfaEnterPage}
      />
      <Route exact path="/signout" component={Logout} />
      <Route exact path="/forgot-password" component={ForgotPasswordFlow} />
      <Route
        exact
        path="/make-card-payment-confirmed"
        component={ThreeDSConfirmation}
      />
      <ProtectedRoute path="/">
        <AuthenticatedRoutes />
      </ProtectedRoute>
    </Switch>
  );
};

export default Routes;
