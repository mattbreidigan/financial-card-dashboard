import { render, screen } from 'test-utils';
import PaymentConfirmation from '../PaymentConfirmation';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { MakePaymentStepData } from '../types';
import { fireEvent, waitFor } from '@testing-library/react';
import { SCHEDULE_PAYMENT } from '../gql/mutations';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';

jest.mock('../PaymentConfirmationButtons');

describe('<PaymentConfirmation />', () => {
  const defaultData: MakePaymentStepData = {
    amount: 100,
    amountHelperText: '',
    amountId: 'ONE_TIME_FIXED',
    cardName: 'Mission Lane Visa',
    // @ts-ignore: is typed as a string but requires a deep refactor to type it correctly; important!: dayjs formats strings and numbers differently
    customPaymentDate: 1645257600000,
    last4: '1797',
    fundingAccount: {
      __typename: 'FundingAccount',
      bankName: 'WELLS FARGO BANK',
      id: 1941706813,
      isDefault: true,
      numberLast4: '2917',
    } as FundingAccounts_fundingAccounts,
    // @ts-ignore: is typed as a string but requires a deep refactor to type it correctly; important!: dayjs formats strings and numbers differently
    paymentDate: 1645257600000,
    paymentDateId: 'scheduledDate',
  };

  test('it renders payment confirmation information', () => {
    render(
      <MockedProvider>
        <PaymentConfirmation
          data={defaultData}
          nextStep={() => undefined}
          previousStep={() => undefined}
        />
      </MockedProvider>,
    );

    expect(screen.getByText(/\$1\.00/i)).toBeInTheDocument();
    expect(
      screen.getByText(/wells fargo bank\(••••2917\)/i),
    ).toBeInTheDocument();

    expect(screen.getByText(/saturday, 02\/19\/22/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /schedule payment/i }),
    ).toBeInTheDocument();
  });

  test('it renders a schedule payment button', () => {
    render(
      <MockedProvider>
        <PaymentConfirmation
          data={defaultData}
          nextStep={() => undefined}
          previousStep={() => undefined}
        />
      </MockedProvider>,
    );
    expect(
      screen.getByRole('button', { name: /schedule payment/i }),
    ).toBeInTheDocument();
  });

  test('it renders a immediate payment button', () => {
    render(
      <MockedProvider>
        <PaymentConfirmation
          data={{ ...defaultData, paymentDateId: 'immediately' }}
          nextStep={() => undefined}
          previousStep={() => undefined}
        />
      </MockedProvider>,
    );
    expect(
      screen.getByRole('button', { name: /submit payment/i }),
    ).toBeInTheDocument();
  });

  test('it renders an error message', async () => {
    const mockedRequest: MockedResponse = {
      request: {
        query: SCHEDULE_PAYMENT,
        variables: {
          accountId: '',
          source: 'WEB',
          fundingAccountId: 1941706813,
          paymentType: 'ONE_TIME_FIXED',
          accountType: 'CREDIT_CARD',
          amount: 100,
          paymentDate: '2022-02-19',
        },
      },
      error: new Error('An error occurred'),
    };

    render(
      <MockedProvider mocks={[mockedRequest]}>
        <PaymentConfirmation
          data={defaultData}
          nextStep={() => undefined}
          previousStep={() => undefined}
        />
      </MockedProvider>,
    );

    const button = screen.getByRole('button', { name: /schedule payment/i });
    fireEvent.click(button);

    await waitFor(() => {
      const expectedErrorMessage =
        "Sorry, we're having some tech trouble. Please try again.";
      expect(screen.queryByText(expectedErrorMessage)).toBeInTheDocument();
    });
  });
});
