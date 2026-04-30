import { render, fireEvent, screen } from '@testing-library/react';
import React from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { FormValues } from './VerifyEnterCode';
import {
  VerifyEnterCodeForm,
  VerifyEnterCodeFormProps,
} from './VerifyEnterCodeForm';

const ON_SUBMIT = jest.fn();
const ON_RESEND_CODE = jest.fn();

const defaultMessagesProps = {
  errorMessage: undefined,
  resendCodeSuccessMessage: undefined,
};

const TestVerifyEnterCodeForm = ({
  formState,
  errorMessage,
  resendCodeSuccessMessage,
}: Pick<
  VerifyEnterCodeFormProps,
  'formState' | 'errorMessage' | 'resendCodeSuccessMessage'
>) => {
  const methods = useForm<FormValues>();
  return (
    <FormProvider {...methods}>
      <VerifyEnterCodeForm
        onSubmit={ON_SUBMIT}
        resendCode={ON_RESEND_CODE}
        formState={formState}
        selectedOtpFactor={{
          id: '2',
          factorType: 'sms',
          phoneNumberLastFour: '6896',
        }}
        errorMessage={errorMessage}
        resendCodeSuccessMessage={resendCodeSuccessMessage}
      />
    </FormProvider>
  );
};

describe('<VerifyEnterCodeForm />', () => {
  test('render error messages', () => {
    const requiredError = {
      message: 'This field cannot be blank.',
      type: 'required',
    };

    render(
      <TestVerifyEnterCodeForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: { otp: requiredError },
        }}
        {...defaultMessagesProps}
      />,
    );

    expect(screen.getByText(requiredError.message)).toBeTruthy();
  });

  test('render dynamic label', () => {
    render(
      <TestVerifyEnterCodeForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
        {...defaultMessagesProps}
      />,
    );

    expect(
      screen.getByLabelText('Enter verification code sent via SMS'),
    ).toBeTruthy();
  });

  test('call onSubmit', () => {
    render(
      <TestVerifyEnterCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        {...defaultMessagesProps}
      />,
    );
    const verifyCodeButton = screen.getByRole('button', {
      name: /verify code/i,
    });
    fireEvent.click(verifyCodeButton);

    expect(ON_SUBMIT).toBeCalledTimes(1);
  });

  test('call onResendCode', () => {
    render(
      <TestVerifyEnterCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        {...defaultMessagesProps}
      />,
    );
    const resendCodeLink = screen.getByRole('link', {
      name: /resend code/i,
    });
    fireEvent.click(resendCodeLink);
    expect(ON_RESEND_CODE).toBeCalledTimes(1);
  });

  test('render errorMessage', () => {
    const testErrorMessage = 'error message from response';
    render(
      <TestVerifyEnterCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        errorMessage={testErrorMessage}
        resendCodeSuccessMessage={undefined}
      />,
    );
    expect(screen.getByText(testErrorMessage)).toBeTruthy();
  });

  test('render successMessage', () => {
    const testSuccessMessage = 'resend code message success';
    render(
      <TestVerifyEnterCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        errorMessage={undefined}
        resendCodeSuccessMessage={testSuccessMessage}
      />,
    );
    expect(screen.getByText(testSuccessMessage)).toBeTruthy();
  });
});
