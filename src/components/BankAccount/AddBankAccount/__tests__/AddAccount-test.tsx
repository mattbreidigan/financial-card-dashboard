import { MockedProvider } from '@apollo/client/testing';
import {
  act,
  fireEvent,
  getByTestId,
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ADD_FUNDING_ACCOUNT_MUTATION } from 'components/BankAccount/queries';
import { GraphQLError } from 'graphql';
import { MemoryRouter } from 'react-router-dom';
import AddAccount, {
  ADD_ACCOUNT_QUERY,
  FUNDING_ACCOUNT_ALREADY_EXIST_ERROR,
  MAX_FUNDING_ACCOUNTS_ALLOWED_ERROR,
  DEFAULT_FUNDING_ACCOUNT_ERROR,
} from '../AddAccount';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345', accountLoading: false }),
}));

const mocks = [
  {
    request: {
      query: ADD_ACCOUNT_QUERY,
      variables: {
        accountId: '12345',
      },
    },
    result: {
      data: {
        account: {
          id: '123',
          statuses: {
            isChargedOff: false,
          },
        },
      },
    },
  },
];

const badRequestMock = [
  {
    request: {
      query: ADD_FUNDING_ACCOUNT_MUTATION,
      variables: {
        routingNumber: '110000000',
        accountNumber: '000123456789',
        status: 'DEFAULT',
        channel: 'WEB',
      },
    },
    result: {
      errors: [
        new GraphQLError('error', null, null, null, null, null, {
          clientName: 'FundingAccountsClient',
          unreported: false,
          code: '400',
          exception: {
            url: 'http://funding-accounts.ent-customer.svc.cluster.local:8080/api/v1/customers/20000011464/funding-accounts?channel=WEB',
            status: 400,
            statusText: 'Bad Request',
            body: {
              '@type': 'ErrorResponse',
              error:
                'Uh-oh! It looks like there’s an error with your bank account number. Please review the bank account number you entered for any typos, try adding another funding account, or reach out to your bank for help.',
              errorCode: 'UNKNOWN_ERROR_CODE',
            },
            stacktrace: [
              'Bad Request',
              '    at AsyncFunction.FundingAccountsAPI.addFundingAccount (/usr/src/app/dist/dataSources/FundingAccountsAPI/FundingAccountsAPI.js:82:23)',
              '    at processTicksAndRejections (node:internal/process/task_queues:96:5)',
            ],
          },
        }),
      ],
    },
  },
];

const fundingAccountAlreadyExists = [
  {
    request: {
      query: ADD_FUNDING_ACCOUNT_MUTATION,
      variables: {
        routingNumber: '110000000',
        accountNumber: '000123456789',
        status: 'DEFAULT',
        channel: 'WEB',
      },
    },
    result: {
      errors: [
        new GraphQLError('Conflict', null, null, null, null, null, {
          clientName: 'FundingAccountsClient',
          unreported: false,
          code: '400',
          exception: {
            url: 'http://funding-accounts.ent-customer.svc.cluster.local:8080/api/v1/customers/20000011464/funding-accounts?channel=WEB',
            status: 400,
            statusText: 'Conflict',
            body: {
              '@type': 'ErrorResponse',
              error:
                'Uh-oh! It looks like there’s an error with your bank account number. Please review the bank account number you entered for any typos, try adding another funding account, or reach out to your bank for help.',
              errorCode: 'FUNDING_ACCOUNTS_ALREADY_EXIST',
            },
            stacktrace: [
              'Bad Request',
              '    at AsyncFunction.FundingAccountsAPI.addFundingAccount (/usr/src/app/dist/dataSources/FundingAccountsAPI/FundingAccountsAPI.js:82:23)',
              '    at processTicksAndRejections (node:internal/process/task_queues:96:5)',
            ],
          },
        }),
      ],
    },
  },
];

const maxSharedFundingAccounts = [
  {
    request: {
      query: ADD_FUNDING_ACCOUNT_MUTATION,
      variables: {
        routingNumber: '110000000',
        accountNumber: '000123456789',
        status: 'DEFAULT',
        channel: 'WEB',
      },
    },
    result: {
      errors: [
        new GraphQLError('Conflict', null, null, null, null, null, {
          clientName: 'FundingAccountsClient',
          unreported: false,
          code: '400',
          exception: {
            url: 'http://funding-accounts.ent-customer.svc.cluster.local:8080/api/v1/customers/20000011464/funding-accounts?channel=WEB',
            status: 400,
            statusText: 'Conflict',
            body: {
              '@type': 'ErrorResponse',
              error:
                'Uh-oh! It looks like there’s an error with your bank account number. Please review the bank account number you entered for any typos, try adding another funding account, or reach out to your bank for help.',
              errorCode: 'FUNDING_ACCOUNTS_MAX_ALLOWED_SHARED_FUNDING_ACCOUNTS',
            },
            stacktrace: [
              'Bad Request',
              '    at AsyncFunction.FundingAccountsAPI.addFundingAccount (/usr/src/app/dist/dataSources/FundingAccountsAPI/FundingAccountsAPI.js:82:23)',
              '    at processTicksAndRejections (node:internal/process/task_queues:96:5)',
            ],
          },
        }),
      ],
    },
  },
];

describe('<AddAccountNumber />', () => {
  it('should have sane defaults', async () => {
    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={mocks} addTypename={false}>
          <AddAccount />
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it('Should display bad account number message on bad request', async () => {
    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={badRequestMock} addTypename={false}>
          <AddAccount />
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Submit')).toBeInTheDocument();
    await act(() => {
      userEvent.type(screen.getByTestId('routingNumber'), '110000000');
      userEvent.type(screen.getByTestId('accountNumber'), '000123456789');
      userEvent.type(
        screen.getByTestId('confirmAccountNumber'),
        '000123456789',
      );
      userEvent.type(screen.getByTestId('routingNumber'), '110000001');
      userEvent.click(screen.getByText('Submit'));
    });

    expect(screen.getByText(DEFAULT_FUNDING_ACCOUNT_ERROR)).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('Should display funding account already exists message on already exists conflict', async () => {
    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={fundingAccountAlreadyExists} addTypename={false}>
          <AddAccount />
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Submit')).toBeInTheDocument();
    await act(() => {
      userEvent.type(screen.getByTestId('routingNumber'), '110000000');
      userEvent.type(screen.getByTestId('accountNumber'), '000123456789');
      userEvent.type(
        screen.getByTestId('confirmAccountNumber'),
        '000123456789',
      );
      userEvent.type(screen.getByTestId('routingNumber'), '110000001');
      userEvent.click(screen.getByText('Submit'));
    });

    expect(
      screen.getByText(FUNDING_ACCOUNT_ALREADY_EXIST_ERROR),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });

  it('Should display funding account max allowed shared funding accounts message on max shared conflict', async () => {
    const { container } = render(
      <MemoryRouter>
        <MockedProvider mocks={maxSharedFundingAccounts} addTypename={false}>
          <AddAccount />
        </MockedProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Submit')).toBeInTheDocument();
    await act(() => {
      userEvent.type(screen.getByTestId('routingNumber'), '110000000');
      userEvent.type(screen.getByTestId('accountNumber'), '000123456789');
      userEvent.type(
        screen.getByTestId('confirmAccountNumber'),
        '000123456789',
      );
      userEvent.type(screen.getByTestId('routingNumber'), '110000001');
      userEvent.click(screen.getByText('Submit'));
    });

    expect(
      screen.getByText(MAX_FUNDING_ACCOUNTS_ALLOWED_ERROR),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
