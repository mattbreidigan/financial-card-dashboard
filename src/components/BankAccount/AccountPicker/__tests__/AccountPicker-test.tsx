import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import AccountPicker from '../AccountPicker';
import { GET_PLAID_LINK_TOKEN } from 'components/BankAccount/AddPlaidAccount/AddPlaidAccount';
import { MakePaymentLinkState } from 'components/MakePayment/types';
import { MockedProvider } from '@apollo/client/testing';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { FundingAccountFields } from 'queries/types/FundingAccountFields';

const mockUseFlags = useFlags as jest.Mock;

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

const accountId = '12345';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

const fundingAccounts = [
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
] as FundingAccountFields[];

const linkState = {
  text: 'Back to make a payment',
  referrer: 'make-payment',
  prevState: {},
} as MakePaymentLinkState;

const plaidLinkTokenMock = {
  request: {
    query: GET_PLAID_LINK_TOKEN,
    variables: { accountId },
  },
  result: {
    data: {
      plaidLinkToken: {
        token: '1234',
      },
    },
  },
};

const customerIdMock = {
  request: {
    query: GET_CUSTOMER_ID_QUERY,
    variables: { accountId },
  },
  result: {
    data: {
      customer: {
        id: '2050562086',
      },
    },
  },
};

describe('<AccountPicker />', () => {
  test('enablePlaidFlow is true', () => {
    mockUseFlags.mockImplementation(() => ({
      enablePlaidFlow: true,
      enablePlaidSpecificUsers: false,
    }));

    render(
      <MockedProvider mocks={[plaidLinkTokenMock, customerIdMock]}>
        <MemoryRouter>
          <AccountPicker
            selected={fundingAccounts[1]}
            onChange={() => {}}
            fundingAccounts={fundingAccounts}
            linkState={linkState}
          />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(
      screen.queryByText('Add a bank through Plaid (recommended)'),
    ).toBeInTheDocument();
  });

  test('renders with no fundingAccounts', () => {
    mockUseFlags.mockImplementation(() => ({
      enablePlaidFlow: false,
      enablePlaidSpecificUsers: false,
    }));

    const { asFragment } = render(
      <MockedProvider mocks={[customerIdMock]}>
        <MemoryRouter>
          <AccountPicker
            selected={null}
            onChange={() => {}}
            fundingAccounts={[]}
            linkState={linkState}
          />
        </MemoryRouter>
      </MockedProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  describe.each(fundingAccounts)(
    'it displays the bankName and accountLast4 of each funding account',
    (account) => {
      test(`it displays the bankName and accountLast4 for ${account.bankName}`, () => {
        mockUseFlags.mockImplementation(() => ({
          enablePlaidFlow: false,
          enablePlaidSpecificUsers: false,
        }));

        render(
          <MockedProvider mocks={[customerIdMock]}>
            <MemoryRouter>
              <AccountPicker
                selected={null}
                onChange={() => {}}
                fundingAccounts={fundingAccounts}
                linkState={linkState}
              />
            </MemoryRouter>
          </MockedProvider>,
        );

        expect(screen.getByText(account.bankName)).toBeInTheDocument();
        expect(
          screen.getByText(`..${account.numberLast4}`),
        ).toBeInTheDocument();
      });
    },
  );

  test('onChange fires with the correct funding account', () => {
    const onChange = jest.fn();

    mockUseFlags.mockImplementation(() => ({
      enablePlaidFlow: false,
      enablePlaidSpecificUsers: false,
    }));

    render(
      <MockedProvider mocks={[customerIdMock]}>
        <MemoryRouter>
          <AccountPicker
            selected={fundingAccounts[0]}
            onChange={onChange}
            fundingAccounts={fundingAccounts}
            linkState={linkState}
          />
        </MemoryRouter>
      </MockedProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /3421/ }));
    expect(onChange).toHaveBeenCalledWith(fundingAccounts[1]);
  });

  test('clicking Add a checking account routes to /add-bank-account', async () => {
    const onChange = jest.fn();
    const history = createMemoryHistory();
    mockUseFlags.mockImplementation(() => ({
      enablePlaidFlow: false,
      enablePlaidSpecificUsers: false,
    }));
    render(
      <MockedProvider mocks={[customerIdMock]}>
        <Router history={history}>
          <AccountPicker
            selected={fundingAccounts[0]}
            onChange={onChange}
            fundingAccounts={fundingAccounts}
            linkState={linkState}
          />
        </Router>
      </MockedProvider>,
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /Enter your routing and account numbers/,
      }),
    );

    expect(onChange).not.toBeCalled();
    expect(history.location.pathname).toBe('/add-bank-account');
  });
});
