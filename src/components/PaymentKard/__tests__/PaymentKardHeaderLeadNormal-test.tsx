import PaymentKardHeaderLeadNormal from '../PaymentKardHeader/PaymentKardHeaderLeadNormal';
import { render, screen } from '@testing-library/react';

describe('<PaymentKardHeaderLeadNormal />', () => {
  it('renders no payment due copy if no payment due', () => {
    render(
      <PaymentKardHeaderLeadNormal
        isPastDue={false}
        paymentInfo={{
          __typename: 'PaymentInfo',
          minimumDue: 25050,
          printDueDate: '2021-10-16',
        }}
        balanceInfo={{
          __typename: 'BalanceInfo',
          remainingStatementBalance: 100,
          statementBalance: 175,
        }}
      />,
    );

    const balancePaid = screen.queryByText(/No minimum payment due/);
    expect(balancePaid).toBeDefined();
  });

  it('renders statement balance paid-off notification when there is no remaining statement balance', () => {
    const { container } = render(
      <PaymentKardHeaderLeadNormal
        isPastDue={false}
        paymentInfo={{
          __typename: 'PaymentInfo',
          minimumDue: 0,
          printDueDate: '2021-10-16',
        }}
        balanceInfo={{
          __typename: 'BalanceInfo',
          remainingStatementBalance: 0,
          statementBalance: 175,
        }}
      />,
    );

    const balancePaid = screen.queryByText(
      /You paid off your last statement balance/,
    );
    expect(balancePaid).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('renders No Minimum Payment Due if statement balance was zero', () => {
    const { container } = render(
      <PaymentKardHeaderLeadNormal
        isPastDue={false}
        paymentInfo={{
          __typename: 'PaymentInfo',
          minimumDue: 0,
          printDueDate: '2021-10-16',
        }}
        balanceInfo={{
          __typename: 'BalanceInfo',
          remainingStatementBalance: 0,
          statementBalance: 175,
        }}
      />,
    );

    const noMinDue = screen.queryByText(/No minimum payment due/);
    expect(noMinDue).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('renders minimum payment due', () => {
    render(
      <PaymentKardHeaderLeadNormal
        isPastDue={false}
        paymentInfo={{
          __typename: 'PaymentInfo',
          minimumDue: 25050,
          printDueDate: '2021-10-16',
        }}
        balanceInfo={{
          __typename: 'BalanceInfo',
          remainingStatementBalance: 100,
          statementBalance: 175,
        }}
      />,
    );

    const minPaymentDue = screen.queryByText(/Minimum payment due:/);
    expect(minPaymentDue).toBeDefined();
  });

  it('renders remaining statement balance if no minimum payment is due', () => {
    render(
      <PaymentKardHeaderLeadNormal
        isPastDue={false}
        paymentInfo={{
          __typename: 'PaymentInfo',
          minimumDue: 0,
          printDueDate: '2021-10-16',
        }}
        balanceInfo={{
          __typename: 'BalanceInfo',
          remainingStatementBalance: 100,
          statementBalance: 175,
        }}
      />,
    );

    const balance = screen.queryByText(/Your remaining statement balance is/);
    expect(balance).toBeDefined();
  });
});
