import { Form, Formik, FormikHelpers, FormikProps } from 'formik';
import * as Yup from 'yup';
import { TrackService } from 'services';
import { TextField } from '@missionlane/compass-ui';
import { LoginLink } from './LoginLink';
import LoginContainer from './LoginContainer';
import LoginActionButtons from './LoginActionButtons';
import { useHistory } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { useOktaAuth } from '@okta/okta-react';
import { AuthnTransaction } from '@okta/okta-auth-js';
import { areCookiesEnabled } from 'utils/areCookiesEnabled';
import { Alert } from '../../General/Alert';
import { OktaErrorMessage } from '../OktaErrorMessage';
import { OktaResponseError } from '../types';
import { AuthError } from '../DefaultAuthError';
import { NativeSyntheticEvent, TextInputKeyPressEventData } from 'react-native';

let storedUsername = '';
try {
  storedUsername = localStorage.getItem('username') || '';
} catch {
  console.log('LocalStorage is not enabled');
}

const validationSchema = Yup.object().shape({
  username: Yup.string()
    .matches(/^(\S+$)/, 'Enter your email without spaces')
    .email(
      'Enter your email in the correct format (like youremail@domain.com).',
    )
    .nullable()
    .required('This field is required.'),
  password: Yup.string().nullable().required('This field is required.'),
});

interface FormValues {
  username: string;
  password: string;
}

const initialValues: FormValues = {
  username: storedUsername,
  password: '',
};

interface LoginPageProps {
  onSuccess: (transaction: AuthnTransaction) => void;
}

const LoginPage = ({ onSuccess }: LoginPageProps) => {
  const history = useHistory();
  const { oktaAuth } = useOktaAuth();
  const [authError, setAuthError] = useState<OktaResponseError>();
  const [emailDirty, setEmailDirty] = useState(false);
  const [passwordDirty, setPasswordDirty] = useState(false);
  const [maskPassword, setMaskPassword] = useState(true);
  const cookiesAreEnabled = useRef(areCookiesEnabled()).current;

  useEffect(() => {
    TrackService.page('Login');
  }, []);

  const handleSubmit = async (
    { username, password }: FormValues,
    { setSubmitting, setStatus }: FormikHelpers<FormValues>,
  ) => {
    // clear prior status
    setAuthError(undefined);
    setStatus('');
    try {
      const transaction = await oktaAuth.signInWithCredentials({
        username,
        password,
      });

      if (transaction.status === 'MFA_ENROLL') {
        throw new Error('User should not not be MFA_ENROLL.');
      }

      localStorage.setItem('username', username);
      setStatus('success');
      TrackService.track({
        event: 'Okta Login Success',
        properties: { user: transaction.user },
      });
      onSuccess(transaction);
    } catch (e) {
      // setAuthError(e);
      TrackService.track({
        event: 'Okta Login Failure',
        properties: { error: e },
      });
      setStatus('error');
      setSubmitting(false);
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    values: FormValues,
    setSubmitting: (isSubmitting: boolean) => void,
    setStatus: (status?: any) => void,
  ) => {
    if (e.nativeEvent.key === 'Enter') {
      setSubmitting(true);
      handleSubmit(values, {
        setSubmitting,
        setStatus,
      } as FormikHelpers<FormValues>);
    }
  };

  const navigateToMissionLaneHome = () => {
    window.location.href = process.env.REACT_APP_MONO_URL as string;
  };

  return (
    <LoginContainer>
      <Formik
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        initialValues={initialValues}
      >
        {({
          isSubmitting,
          status,
          setFieldValue,
          handleChange,
          values,
          errors,
          setSubmitting,
          setStatus,
        }: FormikProps<FormValues>) => (
          <Form>
            <div className="mb4 mb5-ns">
              <TextField
                autoFocus={true}
                id="username"
                name="username"
                label="Email"
                onFocus={() => !emailDirty && setEmailDirty(false)}
                onBlur={() => setEmailDirty(true)}
                onChange={handleChange}
                error={
                  emailDirty && values.username === ''
                    ? 'This field is required.'
                    : errors.username
                }
              />
              {storedUsername && (
                <div className="mt4">
                  <LoginLink
                    onClick={() => {
                      localStorage.setItem('username', '');
                      setFieldValue('username', '');
                    }}
                  >
                    Not your email?
                  </LoginLink>
                </div>
              )}
            </div>
            <TextField
              id="password"
              name="password"
              label="Password"
              onFocus={() => !passwordDirty && setPasswordDirty(false)}
              onBlur={() => setPasswordDirty(true)}
              onChange={handleChange}
              onKeyPress={(e) => {
                handleKeyPress(e, values, setSubmitting, setStatus);
              }}
              secureTextEntry={maskPassword}
              action={{
                label: maskPassword ? 'Show' : 'Hide',
                onPress: () => setMaskPassword(!maskPassword),
              }}
              error={
                passwordDirty && values.password === ''
                  ? 'This field is required.'
                  : errors.password
              }
            />
            <div className="mb3 mv4">
              <LoginLink onClick={() => history.push('/forgot-password')}>
                Forgot your password?
              </LoginLink>
            </div>
            <div className="mb3 mb4">
              <LoginLink external to="https://apply.missionlane.com/lookup">
                New Member? Set up your account.
              </LoginLink>
            </div>
            {authError &&
              (authError.errorCode ? (
                <OktaErrorMessage error={authError} />
              ) : (
                <AuthError error="Sorry, we're having trouble signing you in right now due to technical issues on our end. Please try again in a bit." />
              ))}
            {!cookiesAreEnabled && (
              <Alert
                type="warn"
                message="Please turn on cookies in your browser settings to sign in."
              />
            )}
            <LoginActionButtons
              isSuccess={status === 'success' && !isSubmitting}
              onCancel={navigateToMissionLaneHome}
              isSubmitting={isSubmitting}
            />
          </Form>
        )}
      </Formik>
    </LoginContainer>
  );
};

export default LoginPage;
