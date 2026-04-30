import { MockedProvider } from '@apollo/client/testing';
import { render, screen } from '@testing-library/react';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { CreditCardsList, CreditCardsListProps } from '../CreditCardsList';
import { GetCreditCards_creditCards } from '../types/GetCreditCards';

const mockCreditCards: GetCreditCards_creditCards[] = [
  {
    __typename: 'AccountDetails',
    id: '20000013792',
    availableCredit: 100000,
    currentBalance: 1000,
    cardLast4: '3151',
    name: 'Mission Lane Visa',
    securedCardInfo: null,
  },
  {
    __typename: 'AccountDetails',
    id: '20000013791',
    availableCredit: 30000,
    currentBalance: 0,
    cardLast4: '9326',
    name: 'Mission Lane Visa',
    securedCardInfo: {
      __typename: 'SecuredCardInfo',
      currentAmount: {
        __typename: 'Amount',
        value: 30000,
      },
    },
  },
];

const mockCustomerIdQuery = {
  request: {
    query: GET_CUSTOMER_ID_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '1234',
      },
    },
  },
};

const setup = (creditCards: CreditCardsListProps['creditCards']) =>
  render(
    <MockedProvider mocks={[mockCustomerIdQuery]}>
      <CreditCardsList creditCards={creditCards} />
    </MockedProvider>,
  );

describe('Home Page "Credit Cards" section', () => {
  test('it displays an AccountSummaryCard for each customer account', () => {
    setup(mockCreditCards);
    const currentBalanceTexts = screen.getAllByText('Current balance');
    expect(currentBalanceTexts).toHaveLength(mockCreditCards.length);
  });

  test('it displays no AccountSummaryCards if there are no customer accounts', () => {
    setup([]);
    const currentBalanceText = screen.queryByText('Current balance');
    expect(currentBalanceText).toBeNull();
  });

  test('it displays no AccountSummaryCards if creditCards is not defined', () => {
    setup(undefined);
    const currentBalanceText = screen.queryByText('Current balance');
    expect(currentBalanceText).toBeNull();
  });
});
