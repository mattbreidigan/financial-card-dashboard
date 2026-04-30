import { FormProvider, useForm } from 'react-hook-form';
import VerifyRequestCodeForm, {
  VerifyRequestCodeFormProps,
} from './VerifyRequestCodeForm';
import { FormValues } from './VerifyRequestCode';
import { render, screen, fireEvent } from '@testing-library/react';
import { OtpFactor } from 'services/RiskAuthService';

const ON_SUBMIT = jest.fn();

const TEST_OTP_FACTORS: OtpFactor[] = [
  {
    id: '1',
    factorType: 'call',
    phoneNumberLastFour: '6896',
  },
  {
    id: '2',
    factorType: 'sms',
    phoneNumberLastFour: '6896',
  },
];

const TestVerifyRequestCodeForm = ({
  formState,
}: Pick<VerifyRequestCodeFormProps, 'formState'>) => {
  const methods = useForm<FormValues>();
  return (
    <FormProvider {...methods}>
      <VerifyRequestCodeForm
        formState={formState}
        onSubmit={ON_SUBMIT}
        otpFactors={TEST_OTP_FACTORS}
        error=""
      />
    </FormProvider>
  );
};

describe('<VerifyRequestCodeForm/>', () => {
  test('renders radio options', () => {
    render(
      <TestVerifyRequestCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
      />,
    );
    expect(screen.getByLabelText('Verify via SMS')).toBeTruthy();
    expect(screen.getByLabelText('Verify via Voice Call')).toBeTruthy();
  });

  test('Send Code button is not disabled when isValid is true', () => {
    render(
      <TestVerifyRequestCodeForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
      />,
    );
    const sendCodeButton = screen.getByRole('button');
    expect(sendCodeButton).not.toHaveAttribute('aria-disabled', 'true');
  });

  test('Send Code button is disabled when isValid is false', () => {
    render(
      <TestVerifyRequestCodeForm
        formState={{ isSubmitting: false, isValid: false, errors: {} }}
      />,
    );
    const sendCodeButton = screen.getByRole('button');
    expect(sendCodeButton).toHaveAttribute('aria-disabled', 'true');
  });

  test('call onSubmit', () => {
    render(
      <TestVerifyRequestCodeForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
      />,
    );
    const sendCodeButton = screen.getByRole('button');
    fireEvent.click(sendCodeButton);
    expect(ON_SUBMIT).toBeCalledTimes(1);
  });
});
