import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import AddressChangeButton, {
  GET_ADDRESS_CHANGE_ELIGIBILITY_QUERY,
} from './AddressChangeButton';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345', accountLoading: false }),
}));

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

const isEligibleIsFalseMock = {
  request: {
    query: GET_ADDRESS_CHANGE_ELIGIBILITY_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '12345',
        contactInfo: {
          addressChangeEligibility: { isEligible: false },
        },
      },
    },
  },
};

const isEligibleThrowsErrorMock = {
  request: {
    query: GET_ADDRESS_CHANGE_ELIGIBILITY_QUERY,
    error: new Error('An error occurred'),
  },
  result: {
    data: {
      customer: {
        id: '12345',
        contactInfo: {
          addressChangeEligibility: { isEligible: false },
        },
      },
    },
  },
};

const setup = (mock: MockedResponse) => {
  render(
    <MemoryRouter>
      <MockedProvider mocks={[mock]} addTypename={false}>
        <AddressChangeButton />
      </MockedProvider>
    </MemoryRouter>,
  );
};

describe('<AddressChangeButton />', () => {
  test('show when isEligible is true', async () => {
    setup(isEligibleIsTrueMock);
    await waitForElementToBeRemoved(() => screen.getByTestId('Loader'));
    expect(screen.getByLabelText('Edit')).toBeInTheDocument();
  });

  test('hide when isEligible is false', async () => {
    setup(isEligibleIsFalseMock);
    await waitForElementToBeRemoved(() => screen.getByTestId('Loader'));
    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument();
  });

  test('hide when isEligible throws error', async () => {
    setup(isEligibleThrowsErrorMock);
    await waitForElementToBeRemoved(() => screen.getByTestId('Loader'));
    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument();
  });
});
