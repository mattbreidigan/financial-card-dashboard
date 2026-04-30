import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { MockedProvider } from '@apollo/client/testing';
import MyProfilePage, { GET_MY_PROFILE_INFO_QUERY } from '../MyProfilePage';
import { MemoryRouter } from 'react-router-dom-v5-compat';
import { GraphQLError } from 'graphql';

const MOCK_FINANCIAL_INFO = 'Financial Information Component';
const MOCK_CARDHOLDER_INFO = 'Cardholder Information Component';
const MOCK_UPDATE_INFORMATION_LINK = 'Update Information Link Component';

jest.mock(
  '../FinancialInformation',
  () =>
    function FinancialInformationMock() {
      return <span>{MOCK_FINANCIAL_INFO}</span>;
    },
);
jest.mock(
  '../CardholderInformation',
  () =>
    function CardholderInformationMock() {
      return <span>{MOCK_CARDHOLDER_INFO}</span>;
    },
);
jest.mock(
  '../UpdateInformationLink',
  () =>
    function UpdateInformationLinkMock() {
      return <span>{MOCK_UPDATE_INFORMATION_LINK}</span>;
    },
);

const myProfileMock = {
  request: {
    query: GET_MY_PROFILE_INFO_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '123',
        contactInfo: {
          address: {
            city: 'City',
            postalCode: '123456',
            state: 'St',
            street1: 'Street1',
            street2: 'Street2',
          },
          email: 'test@email.com',
          phoneNumber: '1234567890',
        },
        financialInfo: {
          annualIncome: 100000,
          monthlyLiving: 1000,
          eligibleForUpdate: true,
        },
      },
    },
  },
};

describe('<MyProfilePage />', () => {
  test('it renders My profile header', async () => {
    render(
      <MockedProvider mocks={[myProfileMock]} addTypename={false}>
        <MemoryRouter>
          <MyProfilePage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText('Loading...'));

    expect(
      screen.getByRole('heading', { name: 'My profile' }),
    ).toBeInTheDocument();
  });

  test('it renders cardholder information section header', async () => {
    render(
      <MockedProvider mocks={[myProfileMock]} addTypename={false}>
        <MemoryRouter>
          <MyProfilePage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText('Loading...'));

    expect(screen.getByText(MOCK_CARDHOLDER_INFO)).toBeInTheDocument();
  });

  test('it renders financial information section', async () => {
    render(
      <MockedProvider mocks={[myProfileMock]} addTypename={false}>
        <MemoryRouter>
          <MyProfilePage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText('Loading...'));

    expect(screen.getByText(MOCK_FINANCIAL_INFO)).toBeInTheDocument();
  });

  test('it renders the update information link', async () => {
    render(
      <MockedProvider mocks={[myProfileMock]} addTypename={false}>
        <MemoryRouter>
          <MyProfilePage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText('Loading...'));

    expect(screen.getByText(MOCK_UPDATE_INFORMATION_LINK)).toBeInTheDocument();
  });

  test('it shows full page error when apollo fails to get customer field', async () => {
    render(
      <MockedProvider
        mocks={[
          {
            request: {
              query: GET_MY_PROFILE_INFO_QUERY,
            },
            result: {
              data: {
                customer: null,
              },
              errors: [
                new GraphQLError('apollo failed to get customer field!'),
              ],
            },
          },
        ]}
        addTypename={false}
      >
        <MemoryRouter>
          <MyProfilePage />
        </MemoryRouter>
      </MockedProvider>,
    );

    await waitForElementToBeRemoved(screen.getByText('Loading...'));
    expect(
      screen.getByText('Mocked Generic Fallback Full Component'),
    ).toBeInTheDocument();
  });
});
