import { ChangeAddressFeature } from './ChangeAddressFeature';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { render, screen } from '@testing-library/react';
import { RiskAuthProvider } from '../RiskAuthProvider';
import { MemoryRouter } from 'react-router-dom';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const mockUseHistoryReplace = jest.fn();
jest.mock('react-router-dom', () => {
  const original = jest.requireActual('react-router-dom');
  return {
    __esModule: true,
    ...original,
    useHistory: () => ({
      ...original.useHistory(),
      goBack: jest.fn(),
      replace: mockUseHistoryReplace,
    }),
  };
});

jest.mock('@okta/okta-react', () => ({
  useOktaAuth: jest.fn(),
}));
import { useOktaAuth } from '@okta/okta-react';
import { MockedProvider } from '@apollo/client/testing';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
const mockUseOktaAuth = useOktaAuth as jest.Mock;

const mockUseFlags = useFlags as jest.Mock;

const mockRiskAuth = {
  profileUser: jest.fn(),
  evaluateSession: jest.fn().mockReturnValue('MFA_NOT_REQUIRED'),
  otpRequest: jest.fn(),
  otpEnter: jest.fn(),
  otpFactors: jest.fn(),
};

const mockChangeAddressContainer = 'CHANGE ADDRESS MOCK CONTAINER';

jest.mock('./ChangeAddressContainer/ChangeAddressContainer', () => {
  return () => mockChangeAddressContainer;
});

jest.mock('utils/hooks/useAccountSummaryPath');

beforeEach(() => {
  mockUseOktaAuth.mockImplementation(() => ({
    oktaAuth: {
      signOut: jest.fn(),
      getOriginalUri: jest.fn(() => '/originalUri'),
      removeOriginalUri: jest.fn(),
    },
    authState: {
      isAuthenticated: true,
    },
  }));
});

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

describe('<ChangeAddressFeature />', () => {
  test('showChangeAddress is true', async () => {
    mockUseFlags.mockImplementation(() => ({
      showChangeAddress: true,
    }));

    render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <MemoryRouter>
          <RiskAuthProvider riskAuth={mockRiskAuth}>
            <ChangeAddressFeature />
          </RiskAuthProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(
      await screen.findByText(mockChangeAddressContainer),
    ).toBeInTheDocument();
  });

  test('showChangeAddress is false', async () => {
    mockUseFlags.mockImplementation(() => ({
      showChangeAddress: false,
    }));

    render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <MemoryRouter>
          <RiskAuthProvider riskAuth={mockRiskAuth}>
            <ChangeAddressFeature />
          </RiskAuthProvider>
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(mockUseHistoryReplace).toBeCalledTimes(1);
    expect(mockUseHistoryReplace).toBeCalledWith('/');
  });
});
