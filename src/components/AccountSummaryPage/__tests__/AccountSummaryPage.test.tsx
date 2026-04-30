import { MemoryRouter } from 'react-router-dom';
import AccountSummaryPage, {
  ACCOUNT_SUMMARY_PAGE_QUERY,
} from '../AccountSummaryPage';
import { IssuanceState, IssuanceType } from 'graphql/globalTypes';
import { MockedProvider } from '@apollo/client/testing';
import {
  render,
  waitForElementToBeRemoved,
  screen,
} from '@testing-library/react';

jest.mock('@braze/web-sdk');

jest.mock(
  'components/AccountSummaryPage/Dashboard/DefaultDashboard',
  () => () => 'DefaultDashboard',
);
jest.mock(
  'components/AccountSummaryPage/Dashboard/OnboardingDashboards',
  () => ({
    PendingSecurityDepositDashboard: () => 'PendingSecurityDepositDashboard',
    PreCardMailedDashboard: () => 'PreCardMailedDashboard',
    CardMailedDashboard: () => 'CardMailedDashboard',
    CardDelayedDashboard: () => 'CardDelayedDashboard',
    DeliveryFailedDashboard: () => 'DeliveryFailedDashboard',
    CardActivationFraudDashboard: () => 'CardActivationFraudDashboard',
  }),
);

const ACCOUNT_ID = '12345';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: ACCOUNT_ID, accountLoading: false }),
}));

const mockCustomer = {
  id: '54321',
  contactInfo: {
    email: 'test@email.com',
    firstName: 'Spencer',
  },
};

const mockCard = {
  name: 'Mission Lane Visa',
  last4: '1234',
  issuanceType: IssuanceType.NEW,
  issuanceState: IssuanceState.ACTIVATED,
};

const preMailedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: {
          ...mockCard,
          issuanceType: IssuanceType.NEW,
          issuanceState: IssuanceState.PRE_MAILED,
        },
      },
    },
  },
};

const mailedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: {
          ...mockCard,
          issuanceType: IssuanceType.NEW,
          issuanceState: IssuanceState.MAILED,
        },
      },
    },
  },
};

const delayedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: {
          ...mockCard,
          issuanceType: IssuanceType.NEW,
          issuanceState: IssuanceState.DELAYED,
        },
      },
    },
  },
};

const deliveryFailedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: {
          ...mockCard,
          issuanceType: IssuanceType.NEW,
          issuanceState: IssuanceState.RETURNED,
        },
      },
    },
  },
};

const reissuedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: {
          ...mockCard,
          issuanceType: IssuanceType.REPLACEMENT,
          issuanceState: IssuanceState.MAILED,
        },
      },
    },
  },
};

const activatedMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: false,
        },
        cardDetails: mockCard,
      },
    },
  },
};

const fraudMock = {
  request: {
    query: ACCOUNT_SUMMARY_PAGE_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      customer: mockCustomer,
      account: {
        id: ACCOUNT_ID,
        statuses: {
          hasAppFraud: true,
        },
        cardDetails: mockCard,
      },
    },
  },
};

describe('<AccountSummaryPage />', () => {
  it('should render the loading page', () => {
    const { container } = render(
      <MockedProvider mocks={[preMailedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(screen.getByText(/Loading/)).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('should render the PreCardMailedDashboard', async () => {
    const { container } = render(
      <MockedProvider mocks={[preMailedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('should render the CardMailedDashboard', async () => {
    const { container } = render(
      <MockedProvider mocks={[mailedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('should render the CardDelayedDashboard', async () => {
    const { container } = render(
      <MockedProvider mocks={[delayedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('should render the DeliveryFailedDashboard', async () => {
    const { container } = render(
      <MockedProvider mocks={[deliveryFailedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );
    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('should render the CardActivationFraudDashboard', async () => {
    const { container } = render(
      <MockedProvider mocks={[fraudMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );
    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });

  it('should render the DefaultDashboard when Activated', async () => {
    const { container } = render(
      <MockedProvider mocks={[activatedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );
    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });
  it('should render the default dashboard when reissued', async () => {
    const { container } = render(
      <MockedProvider mocks={[reissuedMock]} addTypename={false}>
        <MemoryRouter>
          <AccountSummaryPage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(container).toMatchSnapshot();
  });
});
