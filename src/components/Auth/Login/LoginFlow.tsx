import { useEffect, useState } from 'react';
import { AuthnTransaction } from '@okta/okta-auth-js';
import LoginPage from './LoginPage';
import OTPEnterPage from './OTPEnterPage';
import OTPRequestPage from './OTPRequestPage';
import LockedOut from '../LockedOut';
import { useOktaAuth } from '@okta/okta-react';
import Loading from 'components/General/Loading';
import PageWrapper from 'components/App/PageWrapper';

const LoginFlow = () => {
  const { oktaAuth } = useOktaAuth();
  const [transaction, setTransaction] = useState<AuthnTransaction>();

  // We need to clear tokens on user landing on /signin if already authenticated to prevent cross-authentication bugs
  useEffect(() => {
    const logoutIfLoggedIn = async () => {
      if (await oktaAuth.isAuthenticated()) {
        oktaAuth.tokenManager.clear();
      }
    };
    logoutIfLoggedIn();
  }, [oktaAuth]);

  useEffect(() => {
    async function onSuccess() {
      let originalUri = oktaAuth.getOriginalUri() || '/';

      if (window.location.search) {
        // pass through any search params from the original location to
        // the okta orginalUri param so we can be correctly redirected
        originalUri += window.location.search;
      }

      if (oktaAuth.isLoginRedirect()) {
        // If the user was redirected to login after authentication expired
        // handleLoginRedirect will handle the tokens and then redirect
        // the user to the URL they came from
        await oktaAuth.handleLoginRedirect();
      } else {
        // Complete the Okta flow by redirecting to Okta and getting the tokens
        // This is where authState.isAuthenticated is updated
        // Redirects to /signin/callback
        await oktaAuth.signInWithRedirect({
          // @ts-ignore incorrect typings? https://developer.okta.com/code/react/okta_react/#create-a-custom-sign-in-form
          sessionToken: transaction.sessionToken,
          originalUri,
        });
      }
    }
    if (transaction?.status === 'SUCCESS') {
      onSuccess();
    }
  }, [transaction]);

  function onCancel() {
    setTransaction(undefined);
  }

  const renderStep = () => {
    switch (transaction?.status) {
      case 'SUCCESS':
        return <Loading />;
      case 'MFA_REQUIRED':
        return (
          <OTPRequestPage
            factors={transaction.factors}
            onSuccess={setTransaction}
            onCancel={onCancel}
          />
        );
      case 'MFA_CHALLENGE':
        return (
          <OTPEnterPage
            transaction={transaction}
            onSuccess={setTransaction}
            onCancel={onCancel}
          />
        );
      case 'LOCKED_OUT':
        return <LockedOut />;
      default:
        return <LoginPage onSuccess={setTransaction} />;
    }
  };

  return <div className="sans-serif lh-copy">{renderStep()}</div>;
};

const LoginFlowWithPageWrapper = () => (
  <PageWrapper>
    <LoginFlow />
  </PageWrapper>
);

export default LoginFlowWithPageWrapper;
