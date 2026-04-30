import convertAutopayToScheduledPayment from 'utils/convertAutopayToScheduledPayment';
import { PaymentType } from 'graphql/globalTypes';
import { AutopayFields } from 'queries/types/AutopayFields';

const defaultAutopayFields = {
  id: '123',
  amount: -100,
  paymentType: PaymentType.MONTHLY_FIXED,
  nextPaymentDate: '2021-09-23',
  dayOfMonth: 23,
  fundingAccount: {
    id: 124,
    bankName: 'TEST BANK',
    numberLast4: '1234',
  },
} as AutopayFields;

const monthyMinimumAutopay = {
  ...defaultAutopayFields,
  paymentType: PaymentType.MONTHLY_MINIMUM,
};

const monthyStatementBalanceAutopay = {
  ...defaultAutopayFields,
  paymentType: PaymentType.MONTHLY_STATEMENT_BALANCE,
};

it('returns the correct amount for MONTHLY_FIXED', () => {
  expect(convertAutopayToScheduledPayment(defaultAutopayFields).amount).toEqual(
    100,
  );
});

it('returns the correct type and amount (0) for MONTHLY_MINIMUM', () => {
  expect(convertAutopayToScheduledPayment(monthyMinimumAutopay).type).toEqual(
    PaymentType.MONTHLY_MINIMUM,
  );
  expect(convertAutopayToScheduledPayment(monthyMinimumAutopay).amount).toEqual(
    0,
  );
});

it('returns the correct type and amount (0) for MONTHLY_STATEMENT_BALANCE', () => {
  expect(
    convertAutopayToScheduledPayment(monthyStatementBalanceAutopay).type,
  ).toEqual(PaymentType.MONTHLY_STATEMENT_BALANCE);
  expect(
    convertAutopayToScheduledPayment(monthyStatementBalanceAutopay).amount,
  ).toEqual(0);
});
