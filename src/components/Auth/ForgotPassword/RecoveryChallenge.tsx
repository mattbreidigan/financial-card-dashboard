import { AuthnTransaction } from '@okta/okta-auth-js';
import ForgotPasswordContainer from './ForgotPasswordContainer';
import { Field, Form, Formik, FormikHelpers } from 'formik';
import { TextField } from '@missionlane/react-shared-ui-library/lib/components/Form/Formik';
import * as Yup from 'yup';
import { TrackService } from 'services';
import { useEffect, useState } from 'react';
import { isOktaError, OktaResponseError, OTPFactor } from '../types';
import LockedOut from '../LockedOut';
import { invalidOtpErrorMessage } from '../OktaErrorMessage';
import SuccessAlert from './SuccessAlert';
import { otpVerify, otpResend } from '../oktaOtpTransactionHelpers';
import NewCustomerLink from './NewCustomerLink';
import LoginInfoSection from '../Login/LoginInfoSection';
import { LoginLink } from '../Login/LoginLink';
import { ContactUsMessage } from '../Login/ContactUsMessage';
import DashboardFeedbackButton from 'components/Button/DashboardFeedbackButton/DashboardFeedbackButton';
import { Notification } from '@missionlane/compass-ui';
import PhoneLink from 'components/General/PhoneLink';
import { cardSupportPhone } from 'utils/contact';

const validationSchema = Yup.object().shape({
  otp: Yup.string().nullable().required('This field is required.'),
});

interface FormValues {
  otp: string;
}

const initialValues: FormValues = {
  otp: '',
};

interface RecoveryChallengeProps {
  authTransaction: AuthnTransaction;
  onSuccess: (transaction: AuthnTransaction) => void;
}

const RecoveryChallenge = ({
  authTransaction,
  onSuccess,
}: RecoveryChallengeProps) => {
  const [authError, setAuthError] = useState<OktaResponseError>();
  const [resentOtpSuccess, setOtpResentSuccess] = useState(false);
  const [isInternalError, setIsInternalError] = useState(false);

  useEffect(() => {
    TrackService.page('Recovery Challenge');
  }, []);

  const resetForm = () => {
    setOtpResentSuccess(false);
    setAuthError(undefined);
  };

  const handleSubmit = async (
    { otp }: FormValues,
    { setErrors, setSubmitting, setStatus }: FormikHelpers<FormValues>,
  ) => {
    setStatus('');
    resetForm();
    try {
      const transaction = await otpVerify(authTransaction, otp);
      setSubmitting(false);
      setStatus('success');
      onSuccess(transaction);
    } catch (e) {
      setSubmitting(false);
      setStatus('error');
      if (isOktaError(e)) {
        if (e.errorCode === 'E0000068') {
          setErrors({ otp: invalidOtpErrorMessage });
        }
      } else {
        setIsInternalError(true);
      }
      setAuthError(e as OktaResponseError);
    }
  };

  async function resendCode() {
    resetForm();
    try {
      const transaction = await otpResend(authTransaction);
      setOtpResentSuccess(true);
      onSuccess(transaction);
    } catch (e) {
      if (isOktaError(e)) {
        setAuthError(e);
      } else {
        throw e;
      }
    }
  }

  // @ts-ignore: AuthTransaction is incorrectly typed in okta-auth-js, ignore until fixed
  const otpMethod: OTPFactor = authTransaction.factorType.toLowerCase();

  if (authError?.errorCode === 'E0000069') {
    return <LockedOut />;
  }

  return (
    <ForgotPasswordContainer header="Verify">
      <p>
        We have sent a security code to the phone number associated with the
        email address you provided. Once you receive it, please enter it below.
      </p>

      <Formik
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        initialValues={initialValues}
        validateOnMount={false}
      >
        {({ isSubmitting, status, values, errors }) => (
          <Form>
            <div>
              <Field
                as={TextField}
                inputProps={{
                  maxLength: otpMethod === 'sms' ? 6 : 5,
                  autoFocus: true,
                }}
                id="otp"
                name="otp"
                label={`Enter verification code sent via ${
                  otpMethod === 'sms' ? 'SMS' : 'Voice Call'
                }`}
              />
            </div>

            {authError && (
              <div className="mb4 mb5-ns">
                <Notification level="error">
                  {isInternalError ? (
                    <>
                      Sorry there's an issue on our end. Resend your code or
                      give us a call at{' '}
                      <PhoneLink phoneNumber={cardSupportPhone} />
                    </>
                  ) : (
                    invalidOtpErrorMessage
                  )}
                </Notification>
              </div>
            )}

            <DashboardFeedbackButton
              defaultText={'Verify Code'}
              type="submit"
              actingText="Submitting..."
              isSuccess={status === 'success'}
              sucessText="Success!"
              isActing={isSubmitting}
              disabled={!!errors.otp || values.otp === ''}
            />

            <LoginInfoSection
              headerText="Didn't receive your code?"
              message={
                <LoginLink onClick={resendCode}>Send a new one.</LoginLink>
              }
            />
            {resentOtpSuccess && (
              <SuccessAlert message="A new code was sent to your device." />
            )}

            <ContactUsMessage />
          </Form>
        )}
      </Formik>
      <div className="mt4">
        <NewCustomerLink />
      </div>
    </ForgotPasswordContainer>
  );
};

export default RecoveryChallenge;
