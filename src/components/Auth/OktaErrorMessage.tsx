import { OktaResponseError } from './types';
import { LoginLink } from './Login/LoginLink';
import DefaultAuthError, { AuthError } from './DefaultAuthError';
import { useEffect } from 'react';
import notifyBugsnag from 'utils/notifyBugsnag/notifyBugsnag';

/*
Okta Error Codes: https://developer.okta.com/docs/reference/error-codes/
 */

interface OktaTimedOutErrorMessageProps {
  onReset: () => void;
}

const OktaTimedOutErrorMessage = ({
  onReset,
}: OktaTimedOutErrorMessageProps) => (
  <AuthError
    error={
      <>
        Authentication timed out. Please{' '}
        <LoginLink onClick={onReset}>start over.</LoginLink>
      </>
    }
  />
);

export const invalidOtpErrorMessage = 'Code is incorrect, please try again.';

const errorsHandledInFormTextInput = ['E0000068'];
export const oktaErrorsToIgnoreInBugsnag = ['E0000004', 'E0000080'];

export const notifyOktaAuthError = (error: OktaResponseError) => {
  const { errorCode } = error;
  if (!oktaErrorsToIgnoreInBugsnag.includes(errorCode)) {
    notifyBugsnag({
      error,
      name: 'OktaAuthError',
      prefix: errorCode,
    });
  }
};

interface OktaErrorMessageProps {
  error: OktaResponseError;
  onReset?: () => void;
}

export const OktaErrorMessage = ({ error, onReset }: OktaErrorMessageProps) => {
  const { errorCode, errorSummary } = error;
  useEffect(() => {
    notifyOktaAuthError(error);
  }, [error]);

  // do not show any error messaging when we already show them in the text input
  if (errorsHandledInFormTextInput.includes(errorCode)) {
    return null;
  }

  if (errorCode === 'E0000011' && onReset) {
    return <OktaTimedOutErrorMessage onReset={onReset} />;
  }

  if (errorCode === 'E0000109') {
    return <AuthError error={errorSummary} />;
  }

  if (errorCode === 'E0000080') {
    const passwordComplexityErrorMessage = error.errorCauses[0].errorSummary;
    return <AuthError error={passwordComplexityErrorMessage} />;
  }

  return <DefaultAuthError />;
};
