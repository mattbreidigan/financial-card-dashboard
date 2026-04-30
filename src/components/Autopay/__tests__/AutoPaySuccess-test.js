import { render } from '@testing-library/react';
import AutoPaySuccess from 'components/Autopay/AutoPaySuccess';
import { MOCK_DATE } from 'utils/constants';
import { IssuanceState, IssuanceType } from '@missionlane/js-utils';
import { ApolloProvider, ApolloClient } from '@apollo/client';
import { BatchHttpLink } from '@apollo/client/link/batch-http';
import { InMemoryCache } from 'apollo-cache-inmemory';

const link = new BatchHttpLink();
const cache = new InMemoryCache();
const client = new ApolloClient({
  link,
  cache,
});

describe('<ManageAutoPay />', () => {
  const card = {
    minDue: 123,
    pendingPayments: [],
    nextStatementCloseDate: 1507766400000,
  };

  const data = {
    amount: 5051,
    nextPaymentDate: MOCK_DATE,
    paymentType: 'CUSTOM_AMOUNT',
    dayOfMonth: 22,
    scheduleId: 321,
    pump: {
      bank: {
        customer: 'foo',
      },
      number: '1234',
    },
  };

  it('should render', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPaySuccess card={card} data={data} />
      </ApolloProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('should not display first payment date when new and pre-mailed', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPaySuccess
          card={{
            ...card,
            issuanceType: IssuanceType.NEW,
            issuanceState: IssuanceState.PRE_MAILED,
          }}
          data={data}
        />
      </ApolloProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
