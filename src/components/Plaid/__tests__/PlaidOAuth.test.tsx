import { useState as useStateMock } from 'react';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';
import { MockedProvider } from '@apollo/client/testing';
import { render, waitFor } from '@testing-library/react';
import { GET_EXCHANGE_PUBLIC_TOKEN_QUERY } from 'components/BankAccount/AddPlaidAccount/AddPlaidAccount';
import PlaidOAuth from '../PlaidOAuth';

const token = '12345';
const publicToken = '12345';

const exchangePublicTokenMock = {
  request: {
    query: GET_EXCHANGE_PUBLIC_TOKEN_QUERY,
    variables: { token, publicToken },
  },
  result: {
    data: {
      accessTokenId: '1234',
    },
  },
};

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useState: jest.fn(),
}));

describe('<PlaidOAuth />', () => {
  const setDisplayError = jest.fn();

  beforeEach(() => {
    (useStateMock as jest.Mock).mockImplementation((displayError) => [
      displayError,
      setDisplayError,
    ]);
  });

  test('renders loading message', () => {
    const history = createMemoryHistory();

    const { asFragment } = render(
      <MockedProvider mocks={[exchangePublicTokenMock]}>
        <Router history={history}>
          <PlaidOAuth />
        </Router>
      </MockedProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  test('user gets redirected back after sucessfully linking an account on /add-auto-pay url', async () => {
    const history = createMemoryHistory({
      initialEntries: ['/add-auto-pay'],
      initialIndex: 0,
    });

    render(
      <MockedProvider mocks={[exchangePublicTokenMock]}>
        <Router history={history}>
          <PlaidOAuth />
        </Router>
      </MockedProvider>,
    );

    await waitFor(() => {
      expect(history.location.pathname).toBe('/add-auto-pay');
    });
  });

  test('user gets redirected back after sucessfully linking an account on /make-payment url', async () => {
    const history = createMemoryHistory({
      initialEntries: ['/make-payment'],
      initialIndex: 0,
    });

    render(
      <MockedProvider mocks={[exchangePublicTokenMock]}>
        <Router history={history}>
          <PlaidOAuth />
        </Router>
      </MockedProvider>,
    );

    await waitFor(() => {
      expect(history.location.pathname).toBe('/make-payment');
    });
  });
});
