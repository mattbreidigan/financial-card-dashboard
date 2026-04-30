import BoundRecentActivityV2, {
  ACTIVITIES_QUERY_V2,
} from '../RecentActivityV2';
import { MockedProvider } from '@apollo/client/testing';
import {
  render,
  screen,
  waitForElementToBeRemoved,
} from '@testing-library/react';

const accountId = '12345';
jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId, accountLoading: false, accountError: '' }),
}));

jest.mock('components/General/TrackingLink', () => () => 'TrackingLink');
jest.mock(
  'components/Transactions/TransactionList',
  () => () => 'TransactionList',
);

const defaultMocks = [
  {
    request: {
      query: ACTIVITIES_QUERY_V2,
      variables: { accountId },
    },
    result: {
      data: {
        account: {
          id: accountId,
          activities: [
            {
              amount: 100,
              date: '2023-01-01T22:00:00Z',
              description: 'test',
              id: '1',
              state: 'POSTED',
              type: 'PURCHASE',
            },
            {
              amount: 200,
              date: '2023-01-01T22:00:00Z',
              description: 'test 2',
              id: '2',
              state: 'POSTED',
              type: 'PURCHASE',
            },
            {
              amount: 300,
              date: '2023-01-01T22:00:00Z',
              description: 'test 3',
              id: '3',
              state: 'POSTED',
              type: 'PURCHASE',
            },
          ],
        },
      },
    },
  },
];

describe('<RecentActivityV2 />', () => {
  it('Should have three transactions', async () => {
    const { container } = render(
      <MockedProvider mocks={defaultMocks} addTypename>
        <BoundRecentActivityV2 />
      </MockedProvider>,
    );
    await waitForElementToBeRemoved(screen.getByText(/Loading/));
    expect(screen.getByText('TransactionList')).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
