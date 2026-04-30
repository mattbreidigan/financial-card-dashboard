import { render, screen } from '@testing-library/react';
import TransactionList from '../TransactionList';
import { ActivitiesFields } from '../types/ActivitiesFields';

jest.mock(
  '../TransactionItem',
  () =>
    ({ transaction }: { transaction: ActivitiesFields }) =>
      <li>TransactionItem {transaction.id}</li>,
);

const allTransactions = [
  {
    __typename: 'Transaction',
    id: '1',
    state: 'PENDING',
    type: 'PURCHASE',
    amount: 100,
    description: '',
    date: '',
  },
  {
    __typename: 'Transaction',
    id: '2',
    state: 'POSTED',
    type: 'PURCHASE',
    amount: 100,
    description: '',
    date: '',
  },
  {
    __typename: 'Transaction',
    id: '3',
    state: 'POSTED',
    type: 'PURCHASE',
    amount: 100,
    description: '',
    date: '',
  },
  {
    __typename: 'Transaction',
    id: '4',
    state: 'POSTED',
    type: 'PURCHASE',
    amount: 100,
    description: '',
    date: '',
  },
] as ActivitiesFields[];

const props = {
  isOpen: true,
  onClose: () => {},
  toggleModal: () => {},
  numberToShow: 2,
  noTransactionsMessage: 'No activity yet.',
  transactions: allTransactions,
};

describe('<TransactionList />', () => {
  it('matches default snapshot', () => {
    const { asFragment } = render(<TransactionList {...props} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it(`renders only props.numberToShow (${props.numberToShow}) transactions`, async () => {
    render(<TransactionList {...props} />);

    const transactionItems = await screen.findAllByText(/TransactionItem/);
    expect(transactionItems).toHaveLength(props.numberToShow);
  });

  it('renders noTransactionsMessage if no transactions', async () => {
    render(<TransactionList {...props} transactions={[]} />);

    const noTransactionMessage = await screen.findByText(
      props.noTransactionsMessage,
    );
    expect(noTransactionMessage).toBeDefined();
  });
});
