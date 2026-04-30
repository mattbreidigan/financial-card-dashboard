const card = {
  id: 1209321,
  userId: 1230912,
  annualFee: 3600,
  purchaseApr: 20.99,
  availableCredit: 60000,
  currentBalance: 0,
  statementBalance: 5000,
  remainingStatementBalance: -10,
  creditLimit: 60000,
  creditScoreInfo: {
    vantageScore: 761,
    fetchedAtDateTime: 1504162800000,
    __typename: 'CreditScoreInfo'
  },
  pumps: [
    {
      id: 1209312,
      number: '5906',
      bank: {
        customer: 'BANK OF AMERICA, N.A.',
        __typename: 'Bank'
      },
      __typename: 'Pump'
    }
  ],
  expirationDate: 1588291200000,
  last4: 2222,
  lastPaymentAmount: 462,
  lastPaymentDate: 1474386778000,
  minDue: 2500,
  nextStatementCloseDate: 1507507200000,
  originationDate: 1462838400000,
  printDueDate: 1506988800000,
  pendingPayments: [
    {
      id: 1,
      amount: -1500,
      state: 'PENDING',
      itemMessage: 'Arrow Card Payment - Thank You',
      transactionDateTime: 1505852314348,
      reference: '1768784982',
      pump: {
        number: '0380',
        bank: {
          customer: 'BANK OF AMERICA, N.A.',
          __typename: 'Bank'
        }
      }
    },
    {
      id: 2,
      amount: -12300,
      state: 'PENDING',
      itemMessage: 'Arrow Card Payment - Thank You',
      transactionDateTime: 1505852314348,
      reference: '1768784987',
      pump: {
        number: '0380',
        bank: {
          customer: 'BANK OF AMERICA, N.A.',
          __typename: 'Bank'
        }
      }
    }
  ],
  treatments: {
    isCardDashboardPaymentPlansEnabled: true
  },
  statements: [
    {
      id: 12312,
      periodEndDate: 1504828800000,
      __typename: 'Statement'
    },
    {
      id: 124124214,
      periodEndDate: 1502236800000,
      __typename: 'Statement'
    },
    {
      id: 124124124,
      periodEndDate: 1496880000000,
      __typename: 'Statement'
    }
  ],
  __typename: 'Card'
};

export default card;
