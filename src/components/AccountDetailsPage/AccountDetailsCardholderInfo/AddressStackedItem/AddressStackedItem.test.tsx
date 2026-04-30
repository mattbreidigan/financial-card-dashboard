import { render, screen } from 'test-utils';
import AddressStackedItem from './AddressStackedItem';
import { AccountSummaryCardholderInfoFragment_contactInfo_address } from '../../types/AccountSummaryCardholderInfoFragment';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { GET_ADDRESS_CHANGE_ELIGIBILITY_QUERY } from './AddressChangeButton/AddressChangeButton';
import { MockedProvider } from '@apollo/client/testing';

const mockUseFlags = useFlags as jest.Mock;

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345', accountLoading: false }),
}));

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const validAddress: AccountSummaryCardholderInfoFragment_contactInfo_address = {
  __typename: 'Address',
  city: 'Chester',
  postalCode: '23831',
  state: 'VA',
  street1: '4524 Wellington Farms Dr',
  street2: '',
};

const isEligibleIsTrueMock = {
  request: {
    query: GET_ADDRESS_CHANGE_ELIGIBILITY_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '12345',
        contactInfo: {
          addressChangeEligibility: { isEligible: true },
        },
      },
    },
  },
};

describe('<AddressStackedItem />', () => {
  test('renders address and change address edit button', async () => {
    mockUseFlags.mockImplementation(() => ({
      showChangeAddress: true,
    }));
    render(
      <MockedProvider mocks={[isEligibleIsTrueMock]} addTypename={false}>
        <AddressStackedItem address={validAddress} />
      </MockedProvider>,
    );
    expect(
      screen.getByText(/4524 Wellington Farms Dr Chester, VA 23831/i),
    ).toBeInTheDocument();

    expect(await screen.findByLabelText('Edit')).toBeInTheDocument();
  });

  test('renders nothing when address is undefined', () => {
    mockUseFlags.mockImplementation(() => ({
      showChangeAddress: true,
    }));
    render(<AddressStackedItem address={undefined} />);
    expect(
      screen.queryByText(/4524 Wellington Farms Dr Chester, VA 23831/i),
    ).not.toBeInTheDocument();
  });

  test('renders nothing when change address flag is off', () => {
    mockUseFlags.mockImplementation(() => ({
      showChangeAddress: false,
    }));
    render(<AddressStackedItem address={validAddress} />);
    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument();
  });
});
