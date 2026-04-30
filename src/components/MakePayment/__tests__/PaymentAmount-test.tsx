import dayjs from 'dayjs';
import PaymentAmount, { BALANCE_INFO_QUERY } from '../PaymentAmount';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PaymentType } from 'graphql/globalTypes';
import { MakePaymentQuery_account_paymentInfo } from '../gql/types/MakePaymentQuery';
import { MockedProvider } from '@apollo/client/testing';

const account = {
  balanceInfo: {
    currentBalance: 1000,
    statementBalance: 500,
    remainingStatementBalance: 500,
  },
  paymentInfo: {
    minimumDue: 100,
    printDueDate: '02/14/17',
    nextStatementCloseDate: dayjs().add(7, 'days').format('YYYY-MM-DD'),
  },
  statuses: {
    isChargedOff: false,
  },
  upcomingPayments: [],
};

describe('<PaymentAmount />', () => {
  it('correctly formats Pay another amount', async () => {
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: BALANCE_INFO_QUERY,
              variables: {
                accountId: '123456789',
              },
            },
            result: {
              data: {
                account: {
                  balanceInfo: {
                    ...account.balanceInfo,
                  },
                },
              },
            },
          },
        ]}
      >
        <PaymentAmount
          paymentInfo={
            account.paymentInfo as MakePaymentQuery_account_paymentInfo
          }
          amount={1000}
          upcomingPayments={account.upcomingPayments}
          onChange={() => {}}
          selected={PaymentType.ONE_TIME_FIXED}
        />
      </MockedProvider>,
    );

    const customAmount = await screen.getByDisplayValue('10.00');
    expect(customAmount).toBeInTheDocument();
  });

  it('displays placeholder for Pay another amount when Current balance is selected', async () => {
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: BALANCE_INFO_QUERY,
              variables: {
                accountId: '123456789',
              },
            },
            result: {
              data: {
                account: {
                  balanceInfo: {
                    ...account.balanceInfo,
                  },
                },
              },
            },
          },
        ]}
      >
        <PaymentAmount
          paymentInfo={
            account.paymentInfo as MakePaymentQuery_account_paymentInfo
          }
          amount={1000}
          upcomingPayments={account.upcomingPayments}
          onChange={() => {}}
          selected={PaymentType.ONE_TIME_CURRENT_BALANCE}
        />
      </MockedProvider>,
    );

    const customAmount = screen.getByLabelText('Custom Amount');

    expect(customAmount).toHaveAttribute('placeholder', '0.00');
    expect(customAmount).toHaveValue('');
  });

  it('sets "Pay another amount" to empty value when a different payment amount is selected', () => {
    const onChange = jest.fn();

    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: BALANCE_INFO_QUERY,
              variables: {
                accountId: '123456789',
              },
            },
            result: {
              data: {
                account: {
                  balanceInfo: {
                    ...account.balanceInfo,
                  },
                },
              },
            },
          },
        ]}
      >
        <PaymentAmount
          paymentInfo={
            account.paymentInfo as MakePaymentQuery_account_paymentInfo
          }
          amount={1000}
          upcomingPayments={account.upcomingPayments}
          onChange={onChange}
          selected={PaymentType.ONE_TIME_FIXED}
        />
      </MockedProvider>,
    );

    const customAmount = screen.getByLabelText('Custom Amount');
    expect(customAmount).toHaveValue('10.00'); // initial value as passed by props

    const minimumPaymentOption = screen.getByRole('button', {
      name: /Minimum payment/,
    });

    userEvent.click(minimumPaymentOption);

    expect(onChange).toHaveBeenCalledWith(
      PaymentType.ONE_TIME_MINIMUM,
      account.paymentInfo.minimumDue,
    );
    expect(customAmount).toHaveValue('');
  });

  it('displays a notification if remaingStatementBalance is unavailable', async () => {
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: BALANCE_INFO_QUERY,
              variables: {
                accountId: '123456789',
              },
            },
            result: {
              data: {
                account: null,
              },
            },
          },
        ]}
      >
        <PaymentAmount
          paymentInfo={
            account.paymentInfo as MakePaymentQuery_account_paymentInfo
          }
          amount={1000}
          upcomingPayments={account.upcomingPayments}
          onChange={() => {}}
          selected={PaymentType.ONE_TIME_CURRENT_BALANCE}
        />
      </MockedProvider>,
    );

    const warningMessage = await screen.findByText(
      'Some options are currently unavailable. We apologize for the inconvenience.',
    );

    expect(warningMessage).toBeInTheDocument();
  });
});
