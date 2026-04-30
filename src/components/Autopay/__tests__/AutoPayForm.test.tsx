import { FundingAccountValidationMethod } from 'graphql/globalTypes';
import { render, screen } from 'test-utils';
import {
  AddUpdateAutopay_account_paymentInfo,
  AddUpdateAutopay_fundingAccounts,
} from '../types/AddUpdateAutopay';
import AutoPayForm from '../AutoPayForm/AutoPayForm';
import { NO_PAYMENT_AMOUNT } from 'utils/constants';
import { MockedProvider } from '@apollo/client/testing';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';

const accountId = '12345';
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false }),
}));

jest.mock('../../MakePayment/PaymentConfirmationButtons');

jest.mock(
  '../../BankAccount/AccountPicker/AccountPicker',
  () => () => 'Mock Account Picker',
);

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

describe('<AutoPayForm />', () => {
  beforeEach(() => {
    render(
      <MockedProvider mocks={[mockCustomerIdQuery]}>
        <AutoPayForm
          data={AUTOPAY_FORM_DATA}
          nextStep={AUTOPAY_FORM_NEXT_STEP}
          paymentInfo={PAYMENT_INFO}
          fundingAccounts={FUNDING_ACCOUNTS}
          autopayStartDateRange={AUTOPAY_START_DATE_RANGE}
          header={AUTOPAY_FORM_HEADER}
        />
      </MockedProvider>,
    );
  });

  test('it displays the funding accounts list', async () => {
    expect(screen.getByText('Mock Account Picker')).toBeInTheDocument();
  });

  test('it displays the due date', async () => {
    expect(screen.getByText(/27th \(due date\)/i)).toBeInTheDocument();
  });

  test('it disables the review auto pay button on mount', async () => {
    // wait for the form to validate and display the No Payment Amount error
    await screen.findByText(NO_PAYMENT_AMOUNT);

    expect(
      screen.getByRole('button', { name: /review autopay/i }),
    ).toHaveAttribute('aria-disabled', 'true');
  });

  test('Select monthly payment plan list has no selected default', () => {
    const selectList = screen
      .getByRole('button', {
        name: /minimum payment/i,
      })
      ?.closest('ul');

    const selectedRadioButtonClassName =
      'br-100 w-50 h-50 content-box bg-blue ba b--blue';

    expect(
      selectList?.getElementsByClassName(selectedRadioButtonClassName),
    ).toHaveLength(0);
  });
});

// **** TEST DATA **** //

const AUTOPAY_FORM_DATA = {
  amount: undefined,
  paymentType: undefined,
  dayOfMonth: undefined,
  fundingAccount: undefined,
  id: undefined,
};

const AUTOPAY_FORM_NEXT_STEP = () => undefined;
const PAYMENT_INFO: AddUpdateAutopay_account_paymentInfo = {
  __typename: 'PaymentInfo',
  minimumDue: 401,
  nextStatementCloseDate: '2022-03-02',
  printDueDate: '2022-02-27',
};

const FUNDING_ACCOUNTS: AddUpdateAutopay_fundingAccounts[] = [
  {
    __typename: 'FundingAccount',
    bankName: 'WELLS FARGO BANK',
    routingNumber: '123456789',
    id: 1941706813,
    isDefault: true,
    numberLast4: '2917',
    validationMethod: FundingAccountValidationMethod.PLAID,
    balances: [{ __typename: 'Balance', balance: 1200 }],
  },
];

const AUTOPAY_START_DATE_RANGE = [
  3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27,
];

const AUTOPAY_FORM_HEADER = 'Set up auto pay';
