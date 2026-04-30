import MfaFeature from './MfaFeature';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { MockedProvider } from '@apollo/client/testing';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const mockUseFlags = useFlags as jest.Mock;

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

describe('<MfaFeature />', () => {
  test('showChangeAddress is true', () => {
    mockUseFlags.mockImplementation(() => ({
      showMfa: true,
    }));

    render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <MemoryRouter>
          <MfaFeature />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(screen.queryByText('Verify')).toBeInTheDocument();
  });

  test('showMfa is false', () => {
    mockUseFlags.mockImplementation(() => ({
      showMfa: false,
    }));

    render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <MemoryRouter>
          <MfaFeature />
        </MemoryRouter>
      </MockedProvider>,
    );
    expect(
      screen.getByTestId('generic-service-fallback-full'),
    ).toBeInTheDocument();
  });
});
