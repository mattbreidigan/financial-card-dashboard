import { MockedProvider } from '@apollo/client/testing';
import { render, waitFor, screen } from '@testing-library/react';
import { useFlags } from 'launchdarkly-react-client-sdk';
import SecurityDeposit from './SecurityDeposit';
import { GET_SECURITY_DEPOSIT_QUERY } from 'queries';

const ACCOUNT_ID = '12345';

const mockUseFlags = useFlags as jest.Mock;

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: ACCOUNT_ID, accountLoading: false }),
}));

const MOCK = {
  request: {
    query: GET_SECURITY_DEPOSIT_QUERY,
    variables: { accountId: ACCOUNT_ID },
  },
  result: {
    data: {
      account: {
        id: ACCOUNT_ID,
        securityDeposit: {
          currentAmount: 30000,
        },
      },
    },
  },
};

const JSX = (
  <MockedProvider mocks={[MOCK]}>
    <SecurityDeposit />
  </MockedProvider>
);

describe('<SecurityDeposit />', () => {
  it('should render null when showSecuredCard is false', () => {
    mockUseFlags.mockImplementation(() => ({
      showSecuredCard: false,
    }));
    render(JSX);

    expect(screen.queryByText('Security Deposit')).not.toBeInTheDocument();
  });

  it('should render <SecurityDepositDotItem/> when showSecuredCard is true', async () => {
    mockUseFlags.mockImplementation(() => ({
      showSecuredCard: true,
    }));
    render(JSX);
    expect(await screen.findByText('Security Deposit')).toBeInTheDocument();
  });

  it('query error returns null', async () => {
    mockUseFlags.mockImplementation(() => ({
      showSecuredCard: true,
    }));
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: GET_SECURITY_DEPOSIT_QUERY,
              variables: { accountId: ACCOUNT_ID },
            },
            error: new Error('some network error'),
          },
        ]}
      >
        <SecurityDeposit />
      </MockedProvider>,
    );
    await waitFor(() =>
      expect(screen.queryByText('Security Deposit')).not.toBeInTheDocument(),
    );
  });
});
