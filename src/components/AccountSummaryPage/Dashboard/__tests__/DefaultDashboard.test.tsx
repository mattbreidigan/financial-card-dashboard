import DefaultDashboard, { DEFAULT_DASHBOARD_QUERY } from '../DefaultDashboard';
import {
  render,
  waitFor,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { AccountInformationContext } from 'components/AccountInformation/AccountInformationProvider';
import { MockedProvider } from '@apollo/client/testing';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { MemoryRouter } from 'react-router-dom-v5-compat';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: () => ({
    promptForIncomeUpdate: false,
    showSecuredCard: false,
    showMulticardExperience: false,
  }),
}));
jest.mock('components/PaymentKard', () => () => 'PaymentKard');
jest.mock('components/RecentActivity', () => () => 'RecentActivity');
jest.mock(
  'components/CashFlowUnderwritingExperience',
  () => () => 'CashFlowUnderwritingExperience',
);

const ACCOUNT_ID = '12345';
const ACCOUNT_NAME = 'Visa';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: ACCOUNT_ID, accountLoading: false }),
}));

const DEFAULT_DASHBOARD_QUERY_MOCK = {
  request: {
    query: DEFAULT_DASHBOARD_QUERY,
    variables: { accountId: ACCOUNT_ID },
    errorPolicy: 'all',
  },
  result: {
    data: {
      account: {
        id: ACCOUNT_ID,
        upcomingPayments: [],
      },
      accountDetails: {
        id: ACCOUNT_ID,
        name: ACCOUNT_NAME,
        cardLast4: '1234',
        availableCredit: 1000,
        currentBalance: 2000,
        securedCardInfo: {
          currentAmount: {
            value: 500,
          },
        },
      },
    },
  },
};

const CUSTOMER_ID_QUERY_MOCK = {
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

describe('<DefaultDashboard />', () => {
  it('default values match snapshot', async () => {
    const { container, getByText, findByText } = render(
      <MemoryRouter>
        <MockedProvider
          mocks={[DEFAULT_DASHBOARD_QUERY_MOCK, CUSTOMER_ID_QUERY_MOCK]}
        >
          <AccountInformationContext.Provider
            value={{
              accountInformation: {
                __typename: 'AccountInformation',
                currentBalance: 2000,
                availableCredit: 1000,
              },
              loading: false,
              rtfTreatment: null,
              refreshEnabled: true,
              refresh: () => {},
            }}
          >
            <DefaultDashboard />
          </AccountInformationContext.Provider>
        </MockedProvider>
      </MemoryRouter>,
    );
    await waitFor(async () => {
      const loading = await findByText('Loading...');
      expect(loading).toBeDefined();
      await waitForElementToBeRemoved(getByText('Loading...'));
      await findByText(ACCOUNT_NAME);
      expect(container).toMatchSnapshot();
    });
  });

  it('should call refreshAccountInfo if refreshEnabled === true', async () => {
    const mockFn = jest.fn();
    render(
      <MemoryRouter>
        <MockedProvider
          mocks={[DEFAULT_DASHBOARD_QUERY_MOCK, CUSTOMER_ID_QUERY_MOCK]}
        >
          <AccountInformationContext.Provider
            value={{
              accountInformation: {
                __typename: 'AccountInformation',
                currentBalance: 2000,
                availableCredit: 1000,
              },
              loading: false,
              rtfTreatment: null,
              refreshEnabled: true,
              refresh: mockFn,
            }}
          >
            <DefaultDashboard />
          </AccountInformationContext.Provider>
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(mockFn).toHaveBeenCalled();
  });
});
