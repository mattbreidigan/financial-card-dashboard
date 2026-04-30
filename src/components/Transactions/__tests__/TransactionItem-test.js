import TransactionItem from '../TransactionItem';
import { render } from '@testing-library/react';

const transaction = {
  id: 123,
  date: 1120320000,
  state: 'PENDING',
  type: 'PAYMENT',
  amount: 500,
  description: 'Payment - Thank You',
};

const transactionNonPending = {
  id: 124,
  date: 1120320000,
  amount: 100,
  state: 'POSTED',
  type: 'PURCHASE',
  description: 'Posted Purchase',
};

describe('<TransactionItem />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(
      <TransactionItem transaction={transaction} />,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('should correctly show non-pending transaction', () => {
    const { asFragment } = render(
      <TransactionItem transaction={transactionNonPending} />,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
