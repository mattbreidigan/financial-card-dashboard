import PaymentKard, { PAYMENT_KARD_QUERY } from '../index';
import { MockedProvider } from '@apollo/client/testing';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';

const accountId = '12345';
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false, accountError: '' }),
}));

const MINIMUM_DUE = 25050;

const defaultMocks = [
  {
    request: {
      query: PAYMENT_KARD_QUERY,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          upcomingPayments: [],
          paymentPlanUrl: null,
          statuses: {
            isDelinquent: false,
            isChargedOff: false,
            isPaymentPlanEligible: false,
            hasAppFraud: false,
            isPastDue: false,
            isBankrupt: false,
          },
          paymentInfo: {
            minimumDue: MINIMUM_DUE,
            printDueDate: '2021-10-16',
          },
          balanceInfo: {
            currentBalance: 3000,
            remainingStatementBalance: 175,
            statementBalance: 100,
          },
          autopay: [],
        },
      },
    },
  },
];

describe('<PaymentKard />', () => {
  it('should have sane defaults', async () => {
    const { container } = render(
      <MockedProvider mocks={defaultMocks} addTypename={true}>
        <PaymentKard
          showScheduledPaymentsLink={false}
          makePaymentLinkState={{
            text: 'Back to payments',
            referrer: '/payments',
          }}
        />
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByTestId('loading'));

    expect(container).toMatchSnapshot();
  });

  // @TODO reenable these tests when PaymentKard query is updated, or see if they're already covered
  // by PaymentKardHeader tests

  // describe('Correctly handles PAST DUE status', () => {
  //   it('Renders past due when a user is delinquent', async () => {
  //     const delinquentWrapper = mount(
  //       <MemoryRouter>
  //         <MockedProvider mocks={defaultMocks} addTypename={false}>
  //           <PaymentKard
  //             loading={false}
  //             makePaymentLinkEvent={{}}
  //             makePaymentLinkState={{}}
  //             card={delinquentCard}
  //           />
  //         </MockedProvider>
  //       </MemoryRouter>,
  //     );

  //     await new Promise((resolve) => setTimeout(resolve, 1));

  //     expect(delinquentWrapper.find('.mt2.mb3').text()).toEqual('Past Due');
  //   });

  //   it('Renders past due when a user is charged off', async () => {
  //     const chargedOffWrapper = mount(
  //       <MemoryRouter>
  //         <MockedProvider mocks={defaultMocks} addTypename={false}>
  //           <PaymentKard
  //             loading={false}
  //             makePaymentLinkEvent={{}}
  //             makePaymentLinkState={{}}
  //             card={chargedOffML}
  //           />
  //         </MockedProvider>
  //       </MemoryRouter>,
  //     );

  //     await new Promise((resolve) => setTimeout(resolve, 1));

  //     expect(chargedOffWrapper.find('.mt2.mb3').text()).toEqual('Past Due');
  //   });

  //   it('Does not show past due when a user is not delinquent or charged off but has an active payment plan', async () => {
  //     const chargedOffWrapper = mount(
  //       <MemoryRouter>
  //         <MockedProvider mocks={defaultMocks} addTypename={false}>
  //           <PaymentKard
  //             loading={false}
  //             makePaymentLinkEvent={{}}
  //             makePaymentLinkState={{}}
  //             card={activePlanEdgeCase}
  //           />
  //         </MockedProvider>
  //       </MemoryRouter>,
  //     );

  //     await new Promise((resolve) => setTimeout(resolve, 1));

  //     expect(chargedOffWrapper.find('.mt2.mb3')).toHaveLength(0);
  //   });
  // });
});
