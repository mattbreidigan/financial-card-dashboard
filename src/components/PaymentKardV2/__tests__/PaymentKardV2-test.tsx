import PaymentKardV2, { PAYMENT_KARD_QUERY_V2 } from '../PaymentKardV2';
import { MemoryRouter } from 'react-router-dom';
import dayjs from 'dayjs';
import { MockedProvider } from '@apollo/client/testing';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { PastDueStatus } from 'graphql/globalTypes';
import { usePastDueStatuses } from 'utils/hooks/usePastDueStatuses';

const accountId = '12345';
const mockUsePastDueStatuses = usePastDueStatuses as jest.Mock;

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false, accountError: '' }),
}));

jest.mock(
  'components/PaymentKardV2/PaymentKardHeaderV2',
  () => () => 'PaymentKardHeaderV2',
);

jest.mock(
  'components/PaymentKardV2/PaymentKardAutopayLinkV2',
  () => () => 'PaymentKardAutopayLinkV2',
);

jest.mock(
  'components/PaymentKardV2/PaymentKardBodyV2',
  () => () => 'PaymentKardBodyV2',
);

jest.mock(
  'components/PaymentKardV2/PaymentKardFooter',
  () => () => 'PaymentKardFooter',
);

jest.mock(
  'components/PaymentKardV2/PaymentKardSettled',
  () => () => 'PaymentKardSettled',
);

jest.mock(
  'components/ScheduledPayments/ScheduledPaymentsModal',
  () => () => 'ScheduledPaymentsModal',
);

jest.mock('utils/hooks/usePastDueStatuses', () => ({
  usePastDueStatuses: jest.fn(),
}));

const MINIMUM_DUE = 25050;
let PRINT_DUE_DATE = dayjs().add(7, 'days').format('YYYY-MM-DD');
let CYCLE_DATE = dayjs().add(10, 'days').format('YYYY-MM-DD');

const defaultMocks = [
  {
    request: {
      query: PAYMENT_KARD_QUERY_V2,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          upcomingPayments: [],
          paymentPlanUrl: null,
          statuses: {
            isDeceased: false,
            isDelinquent: false,
            isChargedOff: false,
            isPaymentPlanEligible: false,
            hasAppFraud: false,
            isPastDue: false,
            isBankrupt: false,
            isDebitEligible: false,
            pastDueStatus: null,
            isSettled: false,
          },
          paymentInfo: {
            minimumDue: MINIMUM_DUE,
            printDueDate: PRINT_DUE_DATE,
            nextStatementCloseDate: CYCLE_DATE,
          },
          autopay: [],
        },
      },
    },
  },
  {
    request: {
      query: PAYMENT_KARD_QUERY_V2,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          upcomingPayments: [],
          paymentPlanUrl: null,
          statuses: {
            isDeceased: true,
            isDelinquent: false,
            isChargedOff: false,
            isPaymentPlanEligible: false,
            hasAppFraud: false,
            isPastDue: false,
            isBankrupt: false,
            isDebitEligible: false,
            pastDueStatus: null,
            isSettled: true,
          },
          paymentInfo: {
            minimumDue: MINIMUM_DUE,
            printDueDate: PRINT_DUE_DATE,
            nextStatementCloseDate: CYCLE_DATE,
          },
          autopay: [],
        },
      },
    },
  },
  {
    request: {
      query: PAYMENT_KARD_QUERY_V2,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          upcomingPayments: [],
          autopay: [],
        },
      },
    },
  },
];

describe('<PaymentKardV2 />', () => {
  it('Should render loading', async () => {
    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isSettled: false,
      },
    }));

    render(
      <MockedProvider mocks={defaultMocks} addTypename>
        <PaymentKardV2 />
      </MockedProvider>,
    );
    expect(screen.getByText(/Loading/)).toBeDefined();
  });

  it('Should render PaymentKard', async () => {
    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isSettled: false,
      },
    }));

    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={defaultMocks} addTypename={false}>
          <PaymentKardV2 />
        </MockedProvider>
      </MemoryRouter>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardSettled', async () => {
    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isSettled: true,
      },
    }));

    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={[defaultMocks[1]]} addTypename={false}>
          <PaymentKardV2 />
        </MockedProvider>
      </MemoryRouter>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(screen.getAllByText(/PaymentKardSettled/)).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardRecoveries', async () => {
    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isSettled: false,
        isRecoveries: true,
        paymentPlanURL: 'https://katabat.com/',
      },
    }));

    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={[defaultMocks[2]]} addTypename={false}>
          <PaymentKardV2 />
        </MockedProvider>
      </MemoryRouter>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(screen.getAllByText(/Your account is in Recoveries/)).toBeDefined();
    expect(container).toMatchSnapshot();
  });
});
