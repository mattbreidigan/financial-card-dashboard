import { MemoryRouter } from 'react-router-dom';
import PaymentsOverview, { PAYMENTS_OVERVIEW_QUERY } from '../PaymentsOverview';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { ActivityState, ActivityType, PaymentType } from 'graphql/globalTypes';
import sizeMe from 'react-sizeme';
import { MockedProvider } from '@apollo/client/testing';
import {
  PaymentsOverviewQuery_account,
  PaymentsOverviewQuery_account_autopay,
  PaymentsOverviewQuery_account_autopay_fundingAccount,
  PaymentsOverviewQuery_account_payments,
  PaymentsOverviewQuery_account_upcomingPayments,
} from '../types/PaymentsOverviewQuery';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345' }),
}));
// payment kard has its own unit test, so its safe to mock here.
jest.mock('components/PaymentKard', () => () => 'PaymentKard');

const testFundingAccount: PaymentsOverviewQuery_account_autopay_fundingAccount =
  {
    __typename: 'FundingAccount',
    id: 4000000001,
    numberLast4: '6789',
    bankName: 'STRIPE TEST BANK',
    isDefault: true,
  };

const testPayments: PaymentsOverviewQuery_account_payments[] = [
  {
    __typename: 'Payment',
    amount: -1,
    date: '2021-09-23T07:01:07.852794Z',
    description: 'PAYMENT - THANK YOU',
    fundingAccount: testFundingAccount,
    id: 'b26a2cd7-d444-4661-871e-917ba3ca72f8',
    reference: '8821968398',
    state: ActivityState.PENDING,
    type: ActivityType.PAYMENT,
  },
  {
    __typename: 'Payment',

    amount: -1,
    date: '2021-09-22T07:01:18.178148Z',
    description: 'PAYMENT - THANK YOU',
    fundingAccount: testFundingAccount,
    id: '539c0ad5-cd02-45d2-b367-96ee91d73438',
    reference: '8821948436',
    state: ActivityState.POSTED,
    type: ActivityType.PAYMENT,
  },
  {
    __typename: 'Payment',

    amount: -3458,
    date: '2021-09-15',
    description: 'PAYMENT - THANK YOU',
    fundingAccount: testFundingAccount,
    id: 'ed4aab37-2394-4ede-9a8f-80653148641d',
    reference: 'Y75VYFV',
    state: ActivityState.CANCELLED,
    type: ActivityType.PAYMENT,
  },
  {
    __typename: 'Payment',

    amount: 3458,
    date: '2021-09-14',
    description: 'Reversed Payment',
    fundingAccount: testFundingAccount,
    id: 'ed4aab37-2394-4ede-9a8f-80653148awefd',
    reference: 'Y75VYFV',
    state: ActivityState.POSTED,
    type: ActivityType.PURCHASE,
  },
];

const testUpcomingPayments: PaymentsOverviewQuery_account_upcomingPayments[] = [
  {
    __typename: 'Payment',
    amount: -1,
    date: '2021-09-23T07:01:07.852794Z',
    description: 'PAYMENT - THANK YOU',
    fundingAccount: testFundingAccount,
    id: 'b26a2cd7-d444-4661-871e-917ba3ca72f8',
    reference: '8821968398',
    state: ActivityState.PENDING,
    type: ActivityType.PAYMENT,
  },
];

const testAutopay: PaymentsOverviewQuery_account_autopay[] = [
  {
    __typename: 'Autopay',
    id: 'fa4b7a76-e8e6-4bc8-b3e5-c5613af61ffb',
    amount: 0,
    paymentType: PaymentType.MONTHLY_STATEMENT_BALANCE,
    nextPaymentDate: '2021-09-24',
    dayOfMonth: 24,
    fundingAccount: testFundingAccount,
  },
];

const DEFAULT_ACCOUNT: PaymentsOverviewQuery_account = {
  __typename: 'Account',
  id: '12345',
  payments: testPayments,
  autopay: testAutopay,
  upcomingPayments: testUpcomingPayments,
  statuses: {
    __typename: 'AccountStatuses',
    isPaymentPlanEligible: false,
    isChargedOff: false,
    isBankrupt: false,
  },
  cardDetails: {
    __typename: 'Card',
    last4: '1234',
  },
};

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

const setup = (
  accountOverrides: Partial<PaymentsOverviewQuery_account> = {},
) => {
  const mockPaymentsOverviewQuery = {
    request: {
      query: PAYMENTS_OVERVIEW_QUERY,
      variables: {
        accountId: '12345',
        fromDate: '2021-10-01',
        toDate: '2022-01-01',
      },
    },
    result: {
      data: {
        account: {
          ...DEFAULT_ACCOUNT,
          ...accountOverrides,
        },
      },
    },
  };

  return render(
    <MockedProvider
      mocks={[mockPaymentsOverviewQuery, mockCustomerIdQuery]}
      addTypename={false}
    >
      <MemoryRouter>
        <PaymentsOverview />
      </MemoryRouter>
    </MockedProvider>,
  );
};

describe('<PaymentsOverview />', () => {
  beforeAll(() => {
    // prevents sizeMe from returning null children in tests
    sizeMe.noPlaceholders = true;
    jest
      .useFakeTimers('modern')
      // for some reason, dayjs returns the day before this mocked date
      .setSystemTime(Date.parse('2022-01-02T00:00:00Z'));
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  it('should have sane defaults', () => {
    const { asFragment } = setup();
    expect(asFragment()).toMatchSnapshot();
  });

  describe('should hide autopay link if charged off, payment plan eligible, or bankrupt', () => {
    it('should hide autopay link if charged off', () => {
      setup({
        statuses: { ...DEFAULT_ACCOUNT.statuses, isChargedOff: true },
      });

      const autopayLink = screen.queryByText(/auto pay/);
      expect(autopayLink).not.toBeInTheDocument();
    });

    it('should hide autopay link if bankrupt', () => {
      setup({
        statuses: { ...DEFAULT_ACCOUNT.statuses, isBankrupt: true },
      });

      const autopayLink = screen.queryByText(/auto pay/);
      expect(autopayLink).not.toBeInTheDocument();
    });

    it('should hide autopay link if payment plan eligible', () => {
      setup({
        statuses: {
          ...DEFAULT_ACCOUNT.statuses,
          isPaymentPlanEligible: true,
        },
      });

      const autopayLink = screen.queryByText(/auto pay/);
      expect(autopayLink).not.toBeInTheDocument();
    });
  });

  // TODO: This test fails when ran through our workflow, but not locally. Fix this.
  it.skip('should show autopay link if not charged off, bankrupt, or payment plan eligible', async () => {
    setup();
    await waitForElementToBeRemoved(screen.getByTestId('loading'));
    const autopayLink = screen.queryByText(/auto pay/);
    expect(autopayLink).toBeInTheDocument();
  });
});
