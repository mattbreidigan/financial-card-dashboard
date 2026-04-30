import { Form, Formik, FormikHelpers } from 'formik';
import { TextField } from '@missionlane/react-shared-ui-library/lib/components/Form/Formik';
import * as Yup from 'yup';
import { TrackService } from 'services';
import ForgotPasswordContainer from './ForgotPasswordContainer';
import { AuthnTransaction } from '@okta/okta-auth-js';
import { useEffect, useState } from 'react';
import { useOktaAuth } from '@okta/okta-react';
import { OktaResponseError, OTPFactor } from '../types';
import NewCustomerLink from './NewCustomerLink';
import LoginInfoSection from '../Login/LoginInfoSection';
import { ContactUsMessage } from '../Login/ContactUsMessage';
import DashboardFeedbackButton from 'components/Button/DashboardFeedbackButton/DashboardFeedbackButton';
import SendCodeOptions from '../Login/SendCodeOptions';
import SupportPhoneLink from 'components/General/SupportPhoneLink';
import { Alert } from 'components/General/Alert';
import { Notification } from '@missionlane/compass-ui';
import PhoneLink from 'components/General/PhoneLink';
import { cardSupportPhone } from 'utils/contact';

const validationSchema = Yup.object().shape({
  username: Yup.string().nullable().required('This field is required.'),
});

interface FormValues {
  username: string;
  factorType: OTPFactor;
}

const initialValues: FormValues = {
  username: '',
  factorType: 'sms',
};

interface ForgotPasswordProps {
  onSuccess: (transaction: AuthnTransaction) => void;
  tokenError: boolean;
}

const ForgotPassword = ({ onSuccess, tokenError }: ForgotPasswordProps) => {
  const [authError, setAuthError] = useState<OktaResponseError>();
  const { oktaAuth } = useOktaAuth();

  const handleSubmit = async (
    { username, factorType }: FormValues,
    { setSubmitting, setStatus }: FormikHelpers<FormValues>,
  ) => {
    // clear prior status
    setAuthError(undefined);
    setStatus('');
    try {
      const transaction = await oktaAuth.forgotPassword({
        username,
        factorType,
      });
      setSubmitting(false);
      setStatus('success');
      onSuccess(transaction);
    } catch (e) {
      setSubmitting(false);
      setStatus('error');
      // setAuthError(e);
    }
  };

  useEffect(() => {
    TrackService.page('Forgot Password');
  }, []);

  return (
    <ForgotPasswordContainer header="Reset Password">
      <Formik
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        initialValues={initialValues}
        validateOnMount={false}
      >
        {({ isSubmitting, status, setFieldValue, values, errors }) => (
          <Form>
            <div className="mb3 mb4-ns">
              <TextField
                inputProps={{ autoFocus: true, disabled: tokenError }}
                id="username"
                name="username"
                label="Email"
              />
              <p className="mt0">
                To keep your account safe, we need to confirm your identity.
                First, we'll send a security code to the phone number associated
                with the email address you provided.
              </p>
            </div>

            <div className="mb4 mb5-ns">
              <SendCodeOptions
                onChange={(selected: string) => {
                  setFieldValue('factorType', selected);
                }}
                selected={values.factorType}
                disabled={tokenError}
              />
            </div>

            {authError && (
              <div className="mb4 mb5-ns">
                <Notification level="error">
                  Sorry there's an issue on our end. Resend your code or give us
                  a call at <PhoneLink phoneNumber={cardSupportPhone} />.{' '}
                </Notification>
              </div>
            )}

            {tokenError && (
              <Alert
                message={
                  <>
                    Your reset link has expired. Please give us a call at{' '}
                    <SupportPhoneLink
                      shouldCallRecoveries={false}
                      feature="Forgot Password: Recovery Token Error"
                    />{' '}
                    to receive a new link.
                  </>
                }
              />
            )}

            <DashboardFeedbackButton
              defaultText="Send my code"
              type="submit"
              actingText="Submitting..."
              isSuccess={status === 'success'}
              sucessText="Success!"
              isActing={isSubmitting}
              disabled={!!errors.username || values.username === ''}
            />

            <div className="mt4 mt5-ns">
              <NewCustomerLink />
            </div>

            <LoginInfoSection
              headerText="Why am I seeing this?"
              message="For added security, Mission Lane requires a one-time
              security code to be sent to your phone, so that we can be
              confident that only you can request a password reset for your account."
            />

            <ContactUsMessage />
          </Form>
        )}
      </Formik>
    </ForgotPasswordContainer>
  );
};

export default ForgotPassword;
