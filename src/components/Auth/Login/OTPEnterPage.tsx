import { useEffect, useMemo, useState } from 'react';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { AuthnTransaction } from '@okta/okta-auth-js';
import { TextField } from '@missionlane/react-shared-ui-library/lib/components/Form/Formik';
import { TrackService } from 'services';
import LoginContainer from './LoginContainer';
import { LoginLink } from './LoginLink';
import LoginActionButtons from './LoginActionButtons';
import LoginInfoSection from './LoginInfoSection';
import { ContactUsMessage } from './ContactUsMessage';
import { isOktaError, OktaResponseError } from '../types';
import { OktaErrorMessage } from '../OktaErrorMessage';
import LockedOut from '../LockedOut';
import {
  otpVerify,
  otpResend as oktaOtpResend,
} from '../oktaOtpTransactionHelpers';
import { useRiskAuth } from 'components/RiskAuthProvider';
import { AuthError } from '../DefaultAuthError';
import { OtpFactor } from 'services/RiskAuthService';
import { Notification } from '@missionlane/compass-ui';
import { cardSupportPhone } from 'utils/contact';
import PhoneLink from 'components/General/PhoneLink';

function validateOtp(value: string, codeLength: number) {
  let error;
  if (!value) {
    error = 'Please enter your security code.';
  } else if (value.length !== codeLength) {
    error = `Code must be ${codeLength} digits.`;
  }
  return error;
}

interface FormValues {
  otp: string;
}

interface Props {
  transaction?: AuthnTransaction;
  onSuccess?: (transaction: AuthnTransaction) => void;
  onCancel: () => void;
  tmxFactor?: OtpFactor;
}

const OTPEnterPage = ({
  transaction,
  onSuccess,
  onCancel,
  tmxFactor,
}: Props) => {
  const { otpEnter, otpResend } = useRiskAuth();
  /**
   * authError handles all errors except "incorrect code",
   * which is handled using the Formik field error. It is
   * displayed as an error block above the action buttons.
   **/
  const [authError, setAuthError] = useState<OktaResponseError>();
  const [riskAuthOtpEnterError, setRiskAuthOtpEnterError] = useState(false);
  const [resendError, setResendError] = useState<string>();

  useEffect(() => {
    TrackService.page('OTP Enter');
  }, []);

  const phoneNumberLastFour = useMemo(() => {
    if (tmxFactor) {
      return tmxFactor?.phoneNumberLastFour || 'XXXX';
    }
    return transaction?.factor?.profile.phoneNumber.slice(-4) || 'XXXX';
  }, [tmxFactor, transaction]);

  const codeLength = useMemo(() => {
    if (tmxFactor) {
      return tmxFactor.factorType === 'call' ? 5 : 6;
    }
    return transaction?.factor?.factorType === 'call' ? 5 : 6;
  }, [tmxFactor, transaction]);

  async function handleSubmit(
    { otp }: FormValues,
    { setErrors, setStatus, setSubmitting }: FormikHelpers<FormValues>,
  ) {
    setAuthError(undefined);
    setRiskAuthOtpEnterError(false);
    if (tmxFactor) {
      try {
        TrackService.track({
          event: 'Risk Auth OTP Enter Submit',
          properties: { factor: tmxFactor },
        });
        // TODO: Remove this non-null assertion when fully moved to TMX
        const response = await otpEnter(tmxFactor!.id, otp);
        setSubmitting(false);
        if (response.success) {
          TrackService.track({
            event: 'Risk Auth OTP Enter Success',
            properties: { tmxFactor },
          });
          setStatus('success');
        } else {
          TrackService.track({
            event: 'Risk Auth OTP Enter Failure',
            properties: {
              response,
              factor: tmxFactor,
            },
          });

          setRiskAuthOtpEnterError(true);
        }
      } catch (e) {
        TrackService.track({
          event: 'Risk Auth OTP Enter Failure',
          properties: { factor: tmxFactor, error: e },
        });
      }
    } else {
      // We are in okta flow
      try {
        if (!transaction) {
          throw new Error('Something went wrong');
        }
        TrackService.track({
          event: 'Okta OTP Enter Submit',
          properties: {
            factor: transaction,
          },
        });
        const updatedTransaction = await otpVerify(transaction, otp);
        setSubmitting(false);
        setStatus('success');
        TrackService.track({
          event: 'Okta OTP Enter Success',
          properties: {
            factor: transaction,
          },
        });
        onSuccess && onSuccess(updatedTransaction);
      } catch (e) {
        TrackService.track({
          event: 'Okta OTP Enter Success',
          properties: {
            factor: transaction,
            errror: e,
          },
        });
        setSubmitting(false);
        if (isOktaError(e)) {
          if (e.errorCode === 'E0000068') {
            setErrors({ otp: 'Code is incorrect, please try again.' });
          }
          setAuthError(e);
        } else {
          throw e;
        }
      }
    }
  }

  async function resendCode() {
    setAuthError(undefined);
    try {
      if (tmxFactor) {
        const result = await otpResend();
        if (!result.success) {
          setResendError(result.error);
        }
      } else {
        if (!transaction) {
          throw new Error('Something went wrong');
        }
        const updatedTransaction = await oktaOtpResend(transaction);
        onSuccess?.(updatedTransaction);
      }
    } catch (e) {
      if (isOktaError(e)) {
        setAuthError(e);
      } else {
        throw e;
      }
    }
  }

  if (authError?.errorCode === 'E0000069') {
    return <LockedOut />;
  }

  return (
    <LoginContainer>
      <p className="mb4 lh-copy">
        We sent a security code to your phone number
        {phoneNumberLastFour ? (
          <>
            {' '}
            ending in <strong>{phoneNumberLastFour}</strong>.{' '}
          </>
        ) : (
          <> on file. </>
        )}
        Once you receive it, please enter it below.
      </p>

      <Formik initialValues={{ otp: '' }} onSubmit={handleSubmit}>
        {({ errors, touched, isSubmitting, status }) => (
          <Form>
            <Field
              validate={(value: string) => validateOtp(value, codeLength)}
              as={TextField}
              label="Security Code"
              id="otp"
              name="otp"
              inputProps={{
                placeholder: codeLength === 6 ? `XXXXXX` : 'XXXXX',
                maxLength: codeLength,
                autoFocus: true,
              }}
            />

            {riskAuthOtpEnterError && (
              <Notification level="error">
                Sorry there's an issue on our end. Resend your code or give us a
                call at <PhoneLink phoneNumber={cardSupportPhone} />.
              </Notification>
            )}

            <LoginInfoSection
              headerText="Didn't receive your code?"
              message={
                <LoginLink onClick={resendCode}>Send a new one.</LoginLink>
              }
            />

            {resendError && <AuthError error={resendError} />}

            <ContactUsMessage />

            {authError && (
              <OktaErrorMessage error={authError} onReset={onCancel} />
            )}

            <LoginActionButtons
              isSuccess={status === 'success'}
              isSubmitting={isSubmitting}
              onCancel={onCancel}
              disableSubmit={touched.otp && !!errors.otp}
            />
          </Form>
        )}
      </Formik>
    </LoginContainer>
  );
};

export default OTPEnterPage;
