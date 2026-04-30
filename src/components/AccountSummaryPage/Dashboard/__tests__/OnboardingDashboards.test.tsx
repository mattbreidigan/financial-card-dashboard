import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import {
  PreCardMailedDashboard,
  CardMailedDashboard,
  CardDelayedDashboard,
  DeliveryFailedDashboard,
  CardActivationFraudDashboard,
  CHARGED_OFF_QUERY,
} from '../OnboardingDashboards';
import { MemoryRouter } from 'react-router-dom-v5-compat';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';

const mockUseFlags = useFlags as jest.Mock;
const accountId = '12345';
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

jest.mock(
  'components/AccountSummaryPage/Dashboard/OnboardingAutoPayKard',
  () => () => 'Mock OnboardingAutoPayKard',
);
jest.mock(
  'components/General/CustomerAddress',
  () => () => 'Mock CustomerAddress',
);

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const notChargedOffMock = {
  request: {
    query: CHARGED_OFF_QUERY,
    variables: {
      customerId: '1234',
    },
  },
  result: {
    data: {
      account: {
        id: accountId,
        statuses: {
          isChargedOff: false,
        },
      },
    },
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

const fundingAccountsMock = {
  request: {
    query: ACH_FUNDING_ACCOUNTS_QUERY,
  },
  result: {
    data: {
      fundingAccounts: [
        {
          id: 1,
          numberLast4: '3342',
          bankName: 'Bank of America',
          isDefault: false,
        },
        {
          id: 2,
          numberLast4: '3421',
          bankName: 'Wells Fargo',
          isDefault: true,
        },
      ],
    },
  },
};

beforeEach(() => {
  jest.useFakeTimers(); //Allows to switch the loading state from the query to false
  mockUseFlags.mockImplementation(() => ({
    enablePlaidOnboarding: true,
  }));
});

describe('<PreCardMailedDashboard />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider
        mocks={[mockCustomerIdQuery, fundingAccountsMock]}
        addTypename={false}
      >
        <MemoryRouter>
          <PreCardMailedDashboard />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(
      await screen.findByText('Your card is on the way!'),
    ).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<CardMailedDashboard />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider
        mocks={[notChargedOffMock, mockCustomerIdQuery, fundingAccountsMock]}
        addTypename={false}
      >
        <MemoryRouter>
          <CardMailedDashboard />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(await screen.findByText('Activate Card')).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<CardDelayedDashboard />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider
        mocks={[notChargedOffMock, mockCustomerIdQuery, fundingAccountsMock]}
        addTypename={false}
      >
        <MemoryRouter>
          <CardDelayedDashboard />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(() => screen.queryByText('Loading...'));

    await expect(
      screen.getByText('Still waiting for your card?'),
    ).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<DeliveryFailedDashboard />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider
        mocks={[notChargedOffMock, mockCustomerIdQuery]}
        addTypename={false}
      >
        <MemoryRouter>
          <DeliveryFailedDashboard />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(() => screen.queryByText('Loading...'));

    expect(
      screen.getByText("We couldn't deliver your card"),
    ).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});

describe('<CardActivationFraudDashboard />', () => {
  it('should have sane defaults', async () => {
    const { asFragment } = render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <MemoryRouter>
          <CardActivationFraudDashboard />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(
      screen.getByText("we've temporarily restricted your account."),
    ).toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});
