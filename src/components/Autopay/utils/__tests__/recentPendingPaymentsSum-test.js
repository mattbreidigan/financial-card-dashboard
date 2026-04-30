import recentPendingPaymentsSum from '../recentPendingPaymentsSum';

const payments = [
  {
    id: '75016',
    amount: -1,
    state: 'POSTED',
    description: 'Arrow Card Payment - Thank You',
    date: 1519321176000,
    reference: '603601',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '28684',
    amount: -7,
    state: 'POSTED',
    description: 'Blue Bottle',
    date: 1519666776000,
    reference: '567172',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '48095',
    amount: 0,
    state: 'SCHEDULED',
    description: 'Los Pollos Hermanos',
    date: 1527266376000,
    reference: '97485',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '54285',
    amount: -3,
    state: 'POSTED',
    description: 'Arrow Card Payment - Thank You',
    date: 1521650376000,
    reference: '309571',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '60057',
    amount: 0,
    state: 'PENDING',
    description: 'Los Pollos Hermanos',
    date: 1525883976000,
    reference: '336840',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '23304',
    amount: -9,
    state: 'PENDING',
    description: 'Walgreens',
    date: 1524587976000,
    reference: '41466',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '41893',
    amount: 0,
    state: 'POSTED',
    description: 'Bobs Giant Burger',
    date: 1521823176000,
    reference: '727768',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '70349',
    amount: -3,
    state: 'DECLINED',
    description: 'Blue Bottle',
    date: 1518802776000,
    reference: '204150',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '46345',
    amount: -9,
    state: 'SCHEDULED',
    description: 'Illy',
    date: 1523205576000,
    reference: '417890',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
  {
    id: '29751',
    amount: -5,
    state: 'DECLINED',
    description: 'City Chopstix',
    date: 1520959176000,
    reference: '383894',
    pump: {
      number: '3342',
      bank: { customer: 'Bank of America', __typename: 'Bank' },
      __typename: 'Pump',
    },
    __typename: 'Transaction',
  },
];
const nextStatementCloseDate = 1523551176000;

describe('rencentPendingPaymentsSum', () => {
  it('gets correct sum', () => {
    expect(recentPendingPaymentsSum(payments, nextStatementCloseDate)).toEqual(
      28,
    );
  });
});
