import { render, waitFor } from '@testing-library/react';
import StatementsModalBody, {
  STATEMENTS_QUERY,
} from 'components/StatementsModal/StatementsModalBody';
import { MockedProvider } from '@apollo/client/testing';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345', accountLoading: false }),
}));

const nullStatementsMock = {
  request: {
    query: STATEMENTS_QUERY,
    variables: { accountId: '12345' },
  },
  result: {
    data: {
      statementLinks: {
        statements: null,
      },
    },
  },
};

const noStatementsMock = {
  request: {
    query: STATEMENTS_QUERY,
    variables: { accountId: '12345' },
  },
  result: {
    data: {
      statementLinks: {
        statements: [],
      },
    },
  },
};

const statementsMock = {
  request: {
    query: STATEMENTS_QUERY,
    variables: { accountId: '12345' },
  },
  result: {
    data: {
      statementLinks: {
        statements: [
          {
            __typename: 'Statement',
            id: 1,
            documentUrl: 'flim',
            date: 1507420800000,
          },
          {
            __typename: 'Statement',
            id: 2,
            documentUrl: 'flam',
            date: 1504656000000,
          },
        ],
      },
    },
  },
};

describe('<StatementsModalBody />', () => {
  it('should render with null statements', async () => {
    const { asFragment, queryByText } = render(
      <MockedProvider mocks={[nullStatementsMock]} addTypename={false}>
        <StatementsModalBody />
      </MockedProvider>,
    );

    await waitFor(() =>
      expect(
        queryByText('You don’t have any statements available'),
      ).toBeTruthy(),
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it('should render with no statements', async () => {
    const { asFragment, queryByText } = render(
      <MockedProvider mocks={[noStatementsMock]} addTypename={false}>
        <StatementsModalBody />
      </MockedProvider>,
    );

    await waitFor(() =>
      expect(
        queryByText('You don’t have any statements available'),
      ).toBeTruthy(),
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it('should render with statements', async () => {
    const { asFragment, queryByText } = render(
      <MockedProvider mocks={[statementsMock]}>
        <StatementsModalBody />
      </MockedProvider>,
    );

    await waitFor(() => expect(queryByText('October 2017')).toBeTruthy());

    expect(asFragment()).toMatchSnapshot();
  });
});
