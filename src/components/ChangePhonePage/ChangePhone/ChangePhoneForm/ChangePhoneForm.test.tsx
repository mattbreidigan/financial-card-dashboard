import ChangePhoneForm, {
  ChangePhoneFormProps,
  ChangePhoneFormValues,
} from './ChangePhoneForm';
import { useForm, FormProvider } from 'react-hook-form';
import { fireEvent, render, screen } from '@testing-library/react';
import { ApolloError } from '@apollo/client';

const ON_SUBMIT = jest.fn();
const ON_CANCEL = jest.fn();

const TestChangePhoneForm = ({
  formState,
  error,
}: Pick<ChangePhoneFormProps, 'formState' | 'error'>) => {
  const methods = useForm<ChangePhoneFormValues>();
  const { setValue } = methods;

  return (
    <FormProvider {...methods}>
      <ChangePhoneForm
        onSubmit={ON_SUBMIT}
        formState={formState}
        error={error}
        onCancel={ON_CANCEL}
        setValue={setValue}
      />
    </FormProvider>
  );
};

describe('<ChangePhoneForm/>', () => {
  test('error message from invalid apollo request', () => {
    render(
      <TestChangePhoneForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        error={new ApolloError({})}
      />,
    );
    expect(
      screen.getByText(
        /We couldn't validate the number you entered. To update your phone number, please contact us/,
      ),
    ).toBeTruthy();
  });

  test('inline form error', () => {
    const requiredError = {
      message: 'This field cannot be blank.',
      type: 'required',
    };

    render(
      <TestChangePhoneForm
        formState={{
          isSubmitting: false,
          isValid: false,
          errors: {
            updatedPhone: requiredError,
          },
        }}
        error={undefined}
      />,
    );
    expect(screen.getByText(requiredError.message)).toBeTruthy();
  });

  test('call onSubmit', () => {
    render(
      <TestChangePhoneForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
        error={undefined}
      />,
    );
    const submitButton = screen.getByRole('button', { name: /confirm/i });
    fireEvent.click(submitButton);
    expect(ON_SUBMIT).toBeCalledTimes(1);
  });

  test('call onCancel', () => {
    render(
      <TestChangePhoneForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
        error={undefined}
      />,
    );
    const cancelButton = screen.getByRole('heading', { name: /cancel/i });
    fireEvent.click(cancelButton);
    expect(ON_CANCEL).toBeCalledTimes(1);
  });
});
