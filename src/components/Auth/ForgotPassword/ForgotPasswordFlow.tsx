import { useEffect, useState } from 'react';
import { AuthnTransaction } from '@okta/okta-auth-js';
import ForgotPassword from './ForgotPassword';
import RecoveryChallenge from './RecoveryChallenge';
import ResetPassword from './ResetPassword';
import ResetPasswordSuccess from './ResetPasswordSuccess';
import Bugsnag from '@bugsnag/js';
import { useLocation } from 'react-router-dom';
import { useOktaAuth } from '@okta/okta-react';
import { isOktaError } from '../types';
import { LoadingPage } from 'components/General/Loading';
import PageWrapper from 'components/App/PageWrapper';

const ForgotPasswordFlow = () => {
  const { oktaAuth } = useOktaAuth();
  const [authTransaction, setAuthTransaction] = useState<AuthnTransaction>();
  const { search } = useLocation();
  const [tokenError, setTokenError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpdateAuthTransaction = (transaction: AuthnTransaction) => {
    setAuthTransaction(transaction);
  };

  function onCancel() {
    setAuthTransaction(undefined);
  }

  useEffect(() => {
    // an agent triggers a reset password email with url /forgot-password?recoveryToken={generatedToken} to a customer
    const skipRecoveryChallengeOtpFromEmailUrl = async () => {
      try {
        const recoveryToken = new URLSearchParams(search).get('recoveryToken');
        if (!recoveryToken) return;
        setLoading(true);
        const transaction = await oktaAuth.verifyRecoveryToken({
          recoveryToken,
        });
        handleUpdateAuthTransaction(transaction);
      } catch (e) {
        if (isOktaError(e)) {
          Bugsnag.notify({
            name: `${e.errorCode}-OktaAuthError`,
            message: e.message || '',
          });
          setTokenError(true);
        } else {
          Bugsnag.notify(JSON.stringify(e));
        }
      } finally {
        setLoading(false);
      }
    };

    skipRecoveryChallengeOtpFromEmailUrl();
  }, [search]);

  const renderStep = () => {
    switch (authTransaction?.status) {
      case 'RECOVERY_CHALLENGE':
        return (
          <RecoveryChallenge
            authTransaction={authTransaction}
            onSuccess={handleUpdateAuthTransaction}
          />
        );
      case 'PASSWORD_RESET':
        return (
          <ResetPassword
            authTransaction={authTransaction}
            onCancel={onCancel}
            onSuccess={handleUpdateAuthTransaction}
          />
        );
      case 'MFA_REQUIRED':
        return <ResetPasswordSuccess />;
      case 'SUCCESS':
        return <ResetPasswordSuccess />;
      default:
        return (
          <ForgotPassword
            onSuccess={handleUpdateAuthTransaction}
            tokenError={tokenError}
          />
        );
    }
  };

  if (loading) return <LoadingPage />;

  return <PageWrapper>{renderStep()}</PageWrapper>;
};

export default ForgotPasswordFlow;
