import { render, screen, fireEvent } from '@testing-library/react';
import AddressForm, { AddressFormProps } from './AddressForm';
import { UpdateAddressFormValues } from './AddressForm';
import { FormProvider, useForm } from 'react-hook-form';

const ON_SUBMIT = jest.fn();
const ON_CANCEL = jest.fn();

const TestAddressForm = ({
  formState,
  error,
}: Pick<AddressFormProps, 'formState' | 'error'>) => {
  const methods = useForm<UpdateAddressFormValues>();
  return (
    <FormProvider {...methods}>
      <AddressForm
        onSubmit={ON_SUBMIT}
        onCancel={ON_CANCEL}
        formState={formState}
        error={error}
      />
    </FormProvider>
  );
};

describe('<AddressForm/>', () => {
  test('confirm button is not disabled when isValid is true', () => {
    render(
      <TestAddressForm
        formState={{ isSubmitting: false, isValid: true, errors: {} }}
        error={new Error()}
      />,
    );
    const submitButton = screen.getByRole('button', { name: /confirm/i });
    expect(submitButton).not.toHaveAttribute('aria-disabled', 'true');
  });

  test('confirm button is not disabled when isValid is false', () => {
    render(
      <TestAddressForm
        formState={{ isSubmitting: false, isValid: false, errors: {} }}
        error={new Error()}
      />,
    );
    const submitButton = screen.getByRole('button', { name: /confirm/i });
    expect(submitButton).toHaveAttribute('aria-disabled', 'true');
  });

  test('render error messages', () => {
    const requiredError = {
      message: 'This field cannot be blank.',
      type: 'required',
    };

    render(
      <TestAddressForm
        formState={{
          isSubmitting: false,
          isValid: false,
          errors: {
            street1: requiredError,
            street2: { message: 'This is not required', type: 'custom' },
            city: requiredError,
            state: requiredError,
            postalCode: requiredError,
          },
        }}
        error={new Error()}
      />,
    );
    const requiredErrorMessages = screen.getAllByText(requiredError.message);
    expect(requiredErrorMessages).toHaveLength(4);
  });

  test('call onSubmit', () => {
    render(
      <TestAddressForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
        error={new Error()}
      />,
    );
    const submitButton = screen.getByRole('button', { name: /confirm/i });
    fireEvent.click(submitButton);
    expect(ON_SUBMIT).toBeCalledTimes(1);
  });

  test('call onCancel', () => {
    render(
      <TestAddressForm
        formState={{
          isSubmitting: false,
          isValid: true,
          errors: {},
        }}
        error={new Error()}
      />,
    );
    const cancelButton = screen.getByRole('heading', { name: /cancel/i });
    fireEvent.click(cancelButton);
    expect(ON_CANCEL).toBeCalledTimes(1);
  });
});
