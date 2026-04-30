import ManageAutoPay, {
  MANAGE_AUTO_PAY_QUERY,
} from 'components/Autopay/ManageAutoPay/ManageAutoPay';
import { IssuanceState, IssuanceType, PaymentType } from 'graphql/globalTypes';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import { MockedProvider } from '@apollo/client/testing';
import { ManageAutoPayQuery_account } from '../types/ManageAutoPayQuery';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345' }),
}));

const autopay = [
  {
    id: '123',
    amount: 5051,
    paymentType: PaymentType.MONTHLY_FIXED,
    dayOfMonth: 22,
    eftaUrl: 'url.com',
    nextPaymentDate: '2021-09-13',
    fundingAccount: {
      id: 123,
      bankName: 'Test bank',
      numberLast4: '1234',
    },
  },
];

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

const setup = (
  manageAutoPayOverrides: Partial<ManageAutoPayQuery_account> = {},
) => {
  const mockManageAutoPayQuery = {
    request: {
      query: MANAGE_AUTO_PAY_QUERY,
      variables: {
        accountId: '12345',
      },
    },
    result: {
      data: {
        account: {
          id: '12345',
          cardDetails: {
            issuanceType: IssuanceType.NEW,
            issuanceState: IssuanceState.ACTIVATED,
            last4: '1234',
          },
          autopay,
          ...manageAutoPayOverrides,
        },
      },
    },
  };

  return render(
    <MockedProvider mocks={[mockManageAutoPayQuery, mockCustomerIdQuery]}>
      <MemoryRouter>
        <ManageAutoPay />
      </MemoryRouter>
    </MockedProvider>,
  );
};

describe('<ManageAutoPay />', () => {
  it('should render', () => {
    const { asFragment } = setup();

    expect(asFragment()).toMatchSnapshot();
  });

  it('should not display next payment date when new and pre-mailed', () => {
    const { asFragment } = setup({
      cardDetails: {
        __typename: 'Card',
        issuanceType: IssuanceType.NEW,
        issuanceState: IssuanceState.PRE_MAILED,
        last4: '1234',
      },
    });

    const nextPayment = screen.queryByText(/Next Payment/);

    expect(nextPayment).not.toBeInTheDocument();
    expect(asFragment()).toMatchSnapshot();
  });
});
