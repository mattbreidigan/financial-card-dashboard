import * as React from 'react';
import { useOktaAuth } from '@okta/okta-react';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import Bugsnag from '@bugsnag/js';
import { UserClaims } from '@okta/okta-auth-js';

interface LoginCallbackProps {
  errorComponent?: React.ComponentType<{ error: Error }>;
  loadingElement?: React.ReactElement;
}

type MissionLaneUser = {
  requester_id?: string;
  mfa?: string;
};

type MissionLaneOktaUser = void | (UserClaims & MissionLaneUser);

const LoginCallback: React.FC<LoginCallbackProps> = ({
  errorComponent,
  loadingElement = null,
}) => {
  const { oktaAuth, authState } = useOktaAuth();
  const [callbackError, setCallbackError] = React.useState(null);

  const ErrorReporter = errorComponent || GenericFallbackFullPage;

  const logCallbackError = async (callBackError: Error) => {
    // catches errors to get metadata regardless of failed okta calls
    const isAuthenticated = await oktaAuth
      .isAuthenticated()
      .catch(Bugsnag.notify);
    const missionLaneOktaUser: MissionLaneOktaUser = await oktaAuth
      .getUser()
      .catch(Bugsnag.notify);
    const oktaTokens = await oktaAuth.tokenManager
      .getTokens()
      .catch(Bugsnag.notify);

    const email = missionLaneOktaUser?.email;
    const customerId = missionLaneOktaUser?.requester_id;
    const mfa = missionLaneOktaUser?.mfa;
    const hasAccessToken = oktaTokens?.accessToken !== undefined;
    const hasIdToken = oktaTokens?.idToken !== undefined;

    Bugsnag.notify(callBackError, (event) => {
      event.setUser(customerId, email);
      event.addMetadata('LoginCallback Component Error', {
        errorType: 'callbackError',
        email,
        customerId,
        isAuthenticated,
        hasAccessToken,
        hasIdToken,
        mfa,
      });
    });
  };

  React.useEffect(() => {
    /**
     * The default behavior of okta-react's LoginCallback component is to call oktaAuth.handleLoginRedirect,
     * which stores the tokens from the callback URL (oktaAuth.storeTokensFromRedirect), and then
     * calls the function defined in Security's restoreOriginalUri prop (see App.tsx).
     *
     * However, because we are calling RiskAuth after getting the Okta token and before we allow the user to
     * view the authenticated experience, we do not want to call oktaAuth.handleLoginRedirect yet.
     *
     * Instead, we use a custom Callback component which grabs the tokens from the signin/callback url
     * (okta.storeTokensFromRedirect) and then wait for RiskAuth to validate the user,
     * then navigate to the appropriate location in the RiskAuthProvider
     */
    oktaAuth.storeTokensFromRedirect().catch(async (e) => {
      await logCallbackError(e);
      setCallbackError(e);
    });
  }, [oktaAuth]);

  const authError = authState?.error;
  if (authError) {
    Bugsnag.notify(authError, (event) => {
      event.addMetadata('LoginCallback Component Error', {
        errorType: 'authError',
      });
    });
  }

  const displayError = callbackError || authError;

  if (displayError) {
    return <ErrorReporter error={displayError} />;
  }

  return loadingElement;
};

export default LoginCallback;
