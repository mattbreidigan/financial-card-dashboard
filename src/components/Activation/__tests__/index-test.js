import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import ActivationFeature, {
  ACTIVATION_QUERY,
} from 'components/Activation/ActivationFeature';
import { MemoryRouter } from 'react-router-dom';
import { useFlags } from 'launchdarkly-react-client-sdk';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const mockUseFlags = useFlags;

const accountId = '12345';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

const activationEligibleMock = {
  request: {
    query: ACTIVATION_QUERY,
    variables: { accountId },
  },
  result: {
    data: {
      account: {
        id: accountId,
        activationEligibility: {
          eligible: true,
        },
      },
    },
  },
};

const activationNotEligibleMock = {
  request: {
    query: ACTIVATION_QUERY,
    variables: { accountId },
  },
  result: {
    data: {
      account: {
        id: accountId,
        activationEligibility: {
          eligible: false,
        },
      },
    },
  },
};

describe('<Activation />', () => {
  it('should show ActivationForm from activation link', async () => {
    mockUseFlags.mockImplementation(() => ({
      showActivation: true,
    }));

    render(
      <MockedProvider mocks={[activationEligibleMock]} addTypename={false}>
        <MemoryRouter>
          <ActivationFeature />
        </MemoryRouter>
      </MockedProvider>,
    );

    const loader = screen.getByText(/Loading/);
    await waitForElementToBeRemoved(loader);

    expect(screen.getByText('Activate your credit card')).toBeInTheDocument();
  });
  it('should redirect to Dashboard if activationEligibility is false', async () => {
    mockUseFlags.mockImplementation(() => ({
      showActivation: true,
    }));

    render(
      <MockedProvider mocks={[activationNotEligibleMock]} addTypename={false}>
        <MemoryRouter>
          <ActivationFeature />
        </MemoryRouter>
      </MockedProvider>,
    );

    const loader = screen.getByText(/Loading/);
    await waitForElementToBeRemoved(loader);

    expect(
      screen.queryByText('Activate your credit card'),
    ).not.toBeInTheDocument();
  });

  it('should show the service error if the showActivation flag is false', async () => {
    mockUseFlags.mockImplementation(() => ({
      showActivation: false,
    }));

    render(
      <MockedProvider mocks={[activationEligibleMock]} addTypename={false}>
        <MemoryRouter>
          <ActivationFeature />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(
      screen.getByText(/We can't activate your card this way right now/),
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Activate your credit card'),
    ).not.toBeInTheDocument();
  });
});
