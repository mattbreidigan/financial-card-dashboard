import Menu, { MENU_ACCOUNT_QUERY, MENU_CUSTOMER_QUERY } from '../Menu';
import { render, screen } from '@testing-library/react';
import { useOktaAuth } from '@okta/okta-react';
import { IssuanceState, IssuanceType } from 'graphql/globalTypes';
import { MockedProvider } from '@apollo/client/testing';
import userEvent from '@testing-library/user-event';
import { useFlags } from 'launchdarkly-react-client-sdk';

const accountId = '12345';
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

jest.mock('@okta/okta-react', () => ({
  useOktaAuth: jest.fn(),
}));

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const mockUseFlags = useFlags as jest.Mock;
const mockUseOktaAuth = useOktaAuth as jest.Mock;

beforeEach(() => {
  mockUseOktaAuth.mockImplementation(() => ({
    oktaAuth: {
      signOut: jest.fn(),
      getOriginalUri: jest.fn(() => '/originalUri'),
    },
    authState: {
      isAuthenticated: true,
    },
  }));
});

const menuQueryMocks = [
  {
    request: {
      query: MENU_ACCOUNT_QUERY,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          statuses: {
            isChargedOff: false,
          },
          cardDetails: {
            issuanceType: IssuanceType.NEW,
            issuanceState: IssuanceState.ACTIVATED,
          },
        },
      },
    },
  },
  {
    request: {
      query: MENU_CUSTOMER_QUERY,
    },
    result: {
      data: {
        customer: {
          id: '6789',
          contactInfo: {
            firstName: 'Bob',
          },
        },
      },
    },
  },
];

describe('<Menu />', () => {
  it('should have sane defaults', async () => {
    mockUseFlags.mockImplementation(() => ({
      showMulticardExperience: false,
      showScheduledMaintenanceOutage: false,
    }));
    const { asFragment } = render(
      <MockedProvider mocks={menuQueryMocks} addTypename={false}>
        <Menu />
      </MockedProvider>,
    );

    expect(await screen.findByText('Bob')).toBeInTheDocument();
    const menuButton = screen.getByRole('button', { name: /Bob/ });

    userEvent.click(menuButton);
    expect(await screen.findByText('Account details')).toBeInTheDocument();

    expect(asFragment()).toMatchSnapshot();
  });
});

describe('sign out', () => {
  it('heap reset identity', async () => {
    mockUseFlags.mockImplementation(() => ({
      showMulticardExperience: true,
      showScheduledMaintenanceOutage: false,
    }));
    render(
      <MockedProvider mocks={menuQueryMocks} addTypename={false}>
        <Menu />
      </MockedProvider>,
    );
    expect(await screen.findByText('Bob')).toBeInTheDocument();
    const menuButton = screen.getByRole('button', { name: /Bob/ });
    userEvent.click(menuButton);

    const signoutButton = screen.getByRole('button', { name: /Sign out/ });
    userEvent.click(signoutButton);
  });
});
