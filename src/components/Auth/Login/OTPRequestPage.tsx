import { useEffect, useMemo, useState } from 'react';
import * as Yup from 'yup';
import { Form, Formik, FormikHelpers } from 'formik';
import { AuthnTransaction } from '@okta/okta-auth-js';
import LoginActionButtons from './LoginActionButtons';
import LoginContainer from './LoginContainer';
import { ContactUsMessage } from './ContactUsMessage';
import { TrackService } from 'services';
import { isOktaError, OktaResponseError, OTPFactor } from '../types';
import LoginInfoSection from './LoginInfoSection';
import Bugsnag from '@bugsnag/js';
import { useRiskAuth } from 'components/RiskAuthProvider';
import { useHistory } from 'react-router';
import SendCodeOptions from './SendCodeOptions';
import { OtpFactor } from 'services/RiskAuthService';
import { Notification } from '@missionlane/compass-ui';
import PhoneLink from 'components/General/PhoneLink';
import { cardSupportPhone } from 'utils/contact';

const validationSchema = Yup.object().shape({
  method: Yup.string().required('Please select a delivery method'),
});
interface FormValues {
  method: OTPFactor;
}

interface OTPRequestPageProps {
  factors?: AuthnTransaction['factors'];
  onSuccess?: (transaction: AuthnTransaction) => void;
  onCancel: () => void;
  tmxFactors?: OtpFactor[];
}

const OTPRequestPage = ({
  factors,
  onSuccess,
  onCancel,
  tmxFactors,
}: OTPRequestPageProps) => {
  const { otpRequest } = useRiskAuth();
  const history = useHistory();
  const [error, setError] = useState<OktaResponseError>();

  useEffect(() => {
    TrackService.page('OTP Request');
  }, []);

  const phoneNumberLastFour = useMemo(() => {
    if (tmxFactors) {
      return tmxFactors?.find((f) => f.factorType === 'sms')
        ?.phoneNumberLastFour;
    }
    return factors
      ?.find((f) => f.factorType === 'sms')
      ?.profile.phoneNumber.slice(-4);
  }, [tmxFactors, factors]);

  const handleSubmit = async (
    { method }: FormValues,
    { setSubmitting, setStatus }: FormikHelpers<FormValues>,
  ) => {
    if (!method) return;

    if (!tmxFactors) {
      // In Okta flow
      const factor = factors?.find((f) => (f.factoryType = method));
      try {
        TrackService.track({
          event: 'Okta OTP Request Submit',
          properties: {
            factor,
          },
        });
        const transaction = await noTmxFactorsOtpRequest(factors, method);
        setSubmitting(false);
        setStatus('success');
        TrackService.track({
          event: 'Okta OTP Request Success',
          properties: {
            factor,
          },
        });
        onSuccess && onSuccess(transaction);
      } catch (e) {
        TrackService.track({
          event: 'Okta OTP Request Failure',
          properties: {
            factor,
          },
        });
        setSubmitting(false);
        if (isOktaError(e)) {
          setError(e);
        } else {
          throw e;
        }
      }
    } else {
      // In Tmx flow
      const chosenFactor = tmxFactors?.find(
        ({ factorType }) => factorType === method,
      );
      TrackService.track({
        event: 'Risk Auth OTP Request Submit',
        properties: {
          factor: chosenFactor,
        },
      });
      if (!chosenFactor) {
        Bugsnag.notify('This should not be hit');
      } else {
        try {
          const result = await otpRequest(chosenFactor);
          if (result.success) {
            TrackService.track({
              event: 'Risk Auth OTP Request Success',
              properties: {
                factor: chosenFactor,
              },
            });
            history.replace('/mfa/enter');
          } else {
            TrackService.track({
              event: 'Risk Auth OTP Request Failure',
              properties: {
                factor: chosenFactor,
              },
            });
          }
        } catch (e) {
          setError(e as OktaResponseError);
        }
      }
    }
  };

  return (
    <LoginContainer>
      <p>
        To keep your account safe, we need to confirm your identity. First,
        we’ll send a security code to your phone number
        {phoneNumberLastFour ? (
          <>
            {' '}
            ending in <strong>{phoneNumberLastFour}</strong>.{' '}
          </>
        ) : (
          <> on file.</>
        )}
      </p>
      <Formik
        initialValues={{ method: 'sms' }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        {({ errors, touched, isSubmitting, status, setFieldValue, values }) => (
          <Form>
            <SendCodeOptions
              onChange={(selected: string) => {
                setFieldValue('method', selected);
              }}
              selected={values.method}
            />

            {error && (
              <Notification level="error">
                Sorry there's an issue on our end. Resend your code or{' '}
                <PhoneLink
                  label="give us a call."
                  phoneNumber={cardSupportPhone}
                  hideNumber
                />
              </Notification>
            )}

            <LoginActionButtons
              submitButtonText="Send my code"
              isSuccess={status === 'success'}
              isSubmitting={isSubmitting}
              onCancel={onCancel}
              disableSubmit={touched.method && !!errors.method}
            />

            <LoginInfoSection
              headerText="Why am I seeing this?"
              message="For added security, Mission Lane sometimes requires a one-time
              security code to be sent to your phone, so that we can be
              confident that only you can sign in."
            />

            <ContactUsMessage />
          </Form>
        )}
      </Formik>
    </LoginContainer>
  );
};

export default OTPRequestPage;

/** Request an Okta OTP security code */
const noTmxFactorsOtpRequest = async (
  factors: AuthnTransaction['factors'],
  chosenFactorType: OTPFactor,
): Promise<AuthnTransaction> => {
  try {
    if (!factors) {
      throw new Error('no MFA factor options found');
    }
    const chosenFactor = factors.find(
      ({ factorType }) => factorType === chosenFactorType,
    );
    return await chosenFactor?.verify();
  } catch (e) {
    if (e instanceof Error) {
      Bugsnag.notify(e);
    } else {
      Bugsnag.notify(JSON.stringify(e));
    }
    throw e;
  }
};
