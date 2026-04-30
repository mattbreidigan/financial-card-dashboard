import { ActivationStatus } from '@missionlane/js-utils';
import dayjs from 'dayjs';
import mockTransaction from './mocks/mockTransaction';
import mockPump from './mocks/mockPump';
import mockValidatedAddress from './mocks/mockValidatedAddress';
import mockCreditScoreInfo from './mocks/mockCreditScoreInfo';
import mockStatement from './mocks/mockStatement';
import mockCard from './mocks/mockCard';
import mockZendeskNotification from './mocks/mockZendeskNotification';
import mockRecurringPayment from './mocks/mockRecurringPayment';
import mockRecurringPaymentType from './mocks/mockRecurringPaymentType';
import mockZendeskInfo from './mocks/mockZendeskInfo';
import randomUnixDateInFuture from './utils/randomUnixDateInFuture';

const mockResolverMap = (overrides = {}) => ({
  // These are fallbacks for Scalar types
  Int: () => 42,
  Float: () => 42.42,
  String: () => '15',
  Long: () => 42.42,
  BigDecimal: () => 42.42,

  Card: mockCard(overrides.Card),
  Statement: mockStatement(overrides.Statement),
  CreditScoreInfo: mockCreditScoreInfo(overrides.CreditScoreInfo),
  ValidatedAddress: mockValidatedAddress(overrides.ValidatedAddress),
  Pump: mockPump(overrides.Pump),
  ZendeskNotification: mockZendeskNotification(overrides.ZendeskNotification),
  Transaction: mockTransaction(overrides.Transaction),
  RecurringPayment: mockRecurringPayment(overrides.RecurringPayment),
  RecurringPaymentType: mockRecurringPaymentType(overrides.RecurringPayment),
  Zendesk: mockZendeskInfo(overrides.Zendesk),
  Mutation: () => ({
    activate: () => ({
      ...mockCard,
      activationStatus: ActivationStatus.ACTIVATED,
    }),
    addPump: () => {
      const pump = mockPump(overrides.Pump)();
      return {
        ...pump,
      };
    },
    cancelScheduledPayment: () => {
      const card = mockCard(overrides.Card)();

      // paymentId gets passed in as false on mock-server for some reason. If it
      // didn't, this would probably work.

      // return {
      //   ...card,
      //   transactions: card.transactions.map(transaction => {
      //     if (transaction.reference !== paymentId) {
      //       return transaction;
      //     }
      //
      //     return {
      //       ...transaction,
      //       state: 'CANCELED'
      //     };
      //   })
      // };

      return {
        ...card,
        transactions: [],
      };
    },
    makePayment: (query, { amount }) =>
      // Throw an error here to mimic a gql error response
      //
      // {
      //   data: {
      //     makePayment: null
      //   },
      //   errors: [
      //     {
      //       message: 'foo'
      //     }
      //   ]
      // }
      //
      // throw new Error('foo');

      ({
        ...mockCard,
        filteredTransactions: [
          {
            id: 12345,
            amount: amount * -1,
            state: 'PENDING',
            type: 'PAYMENT',
            itemMessage: 'Arrow Card Payment - Thank You',
            transactionDateTime: dayjs().valueOf(),
            reference: '987654321',
          },
        ],
      }),
    setupRecurringPayment: (
      query,
      { recurringPaymentType, pumpId, amount },
    ) => ({
      ...mockCard,
      recurringPayment: {
        scheduleId: 12345,
        amount,
        recurringPaymentType,
        pumpId,
        nextPaymentDate: randomUnixDateInFuture(20),
        dayOfMonth: '13',
        dayOfWeek: '7',
      },
    }),
    modifyRecurringPayment: (
      query,
      { recurringPaymentType, pumpId, amount },
    ) => ({
      ...mockCard,
      recurringPayment: {
        scheduleId: 12345,
        amount,
        recurringPaymentType,
        pumpId,
        nextPaymentDate: randomUnixDateInFuture(20),
        dayOfMonth: '13',
        dayOfWeek: '7',
      },
    }),
    cancelRecurringPayment: () => ({
      ...mockCard,
    }),
    schedulePayment: (query, { amount, paymentDate }) => ({
      ...mockCard,
      filteredTransactions: [
        {
          id: 12345,
          amount: amount * -1,
          state: 'SCHEDULED',
          type: 'PAYMENT',
          itemMessage: 'Arrow Card Payment - Thank You',
          transactionDateTime: paymentDate,
          reference: '987654321',
        },
      ],
    }),
    setDefaultPump: () => ({
      ...mockCard,
    }),
    disablePump: () => ({
      ...mockCard,
    }),
  }),
});

export default mockResolverMap;
