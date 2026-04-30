import ForgotPasswordContainer from './ForgotPasswordContainer';
import { Form, Formik, FormikHelpers, FormikProps } from 'formik';
import * as yup from 'yup';
import { AuthnTransaction } from '@okta/okta-auth-js';
import { useEffect, useState } from 'react';
import { TrackService } from 'services';
import { isOktaError, OktaResponseError } from '../types';
import { OktaErrorMessage } from '../OktaErrorMessage';
import Bugsnag from '@bugsnag/js';
import DashboardFeedbackButton from 'components/Button/DashboardFeedbackButton/DashboardFeedbackButton';
import PasswordValidator, {
  validatePasswordComplexity,
} from './PasswordValidator';
import { TextField } from '@missionlane/compass-ui';

const validationSchema = yup.object().shape({
  newPassword: yup
    .string()
    .required('Please enter your new password.')
    .test(
      'meets-complexity',
      'Please make sure your new password meets the complexity requirements listed below.',
      (value) => (value ? validatePasswordComplexity(value).isValid : false),
    ),
  repeatPassword: yup
    .string()
    .required('Please enter your new password again.')
    .oneOf(
      [yup.ref('newPassword')],
      'Please correctly enter your new password again.',
    ),
});
interface FormValues {
  newPassword: string;
  repeatPassword: string;
}

const initialValues: FormValues = {
  newPassword: '',
  repeatPassword: '',
};

interface Props {
  authTransaction: AuthnTransaction;
  onSuccess: (transaction: AuthnTransaction) => void;
  onCancel: () => void;
}

const ResetPassword = ({ authTransaction, onSuccess, onCancel }: Props) => {
  const [authError, setAuthError] = useState<OktaResponseError>();
  const [maskPassword, setMaskPassword] = useState(true);
  const [maskRepeatPassword, setMaskRepeatPassword] = useState(true);

  useEffect(() => {
    TrackService.page('Reset Password');
  }, []);

  const onSubmit = async (
    { newPassword }: FormValues,
    { setErrors, setSubmitting, setStatus }: FormikHelpers<FormValues>,
  ) => {
    setAuthError(undefined);
    try {
      const transaction = await resetPassword(authTransaction, newPassword);
      setSubmitting(false);
      setStatus('success');
      onSuccess(transaction);
    } catch (e) {
      setSubmitting(false);
      setStatus('error');
      setErrors({ newPassword: ' ', repeatPassword: ' ' });
      if (isOktaError(e)) {
        setAuthError(e);
      } else {
        throw e;
      }
    }
  };

  return (
    <ForgotPasswordContainer header="Reset Password">
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema}
        // defining initialErrors controls the value of isValid on mount so we can
        // disable the button before the user touches the form
        initialErrors={{
          newPassword: 'Please enter your new password.',
        }}
      >
        {({
          errors,
          handleChange,
          isSubmitting,
          values,
          isValid,
        }: FormikProps<FormValues>) => {
          return (
            <Form>
              <TextField
                autoFocus={true}
                id="newPassword"
                name="newPassword"
                label="New Password"
                onChange={handleChange}
                secureTextEntry={maskPassword}
                action={{
                  label: maskPassword ? 'Show' : 'Hide',
                  onPress: () => {
                    setMaskPassword(!maskPassword);
                  },
                }}
                error={errors.newPassword}
              />
              <PasswordValidator password={values.newPassword} />

              <TextField
                id="repeatPassword"
                name="repeatPassword"
                label="Repeat Password"
                onChange={handleChange}
                secureTextEntry={maskRepeatPassword}
                action={{
                  label: maskRepeatPassword ? 'Show' : 'Hide',
                  onPress: () => {
                    setMaskRepeatPassword(!maskRepeatPassword);
                  },
                }}
                error={errors.repeatPassword}
              />

              {authError && (
                <OktaErrorMessage error={authError} onReset={onCancel} />
              )}

              <DashboardFeedbackButton
                className="mt4"
                defaultText={'Reset Password'}
                type="submit"
                actingText="Submitting..."
                isSuccess={status === 'success'}
                sucessText="Success!"
                isActing={isSubmitting}
                disabled={!isValid}
              />
            </Form>
          );
        }}
      </Formik>
    </ForgotPasswordContainer>
  );
};

const resetPassword = async (
  authTransaction: AuthnTransaction,
  newPassword: string,
): Promise<AuthnTransaction> => {
  try {
    if (!authTransaction.resetPassword) {
      throw new Error('resetPassword function is undefined');
    }
    return await authTransaction.resetPassword({ newPassword });
  } catch (e) {
    if (e instanceof Error) {
      Bugsnag.notify(e);
    } else {
      Bugsnag.notify(JSON.stringify(e));
    }
    throw e;
  }
};

export default ResetPassword;
