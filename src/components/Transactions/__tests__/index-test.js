import { render } from '@testing-library/react';
import TransactionList from '../TransactionList';

describe('<TransactionList />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(
      <TransactionList
        transactions={[]}
        noTransactionsMessage="No activity yet."
      />,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
