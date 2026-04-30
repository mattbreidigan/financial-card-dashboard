import { render } from '@testing-library/react';
import dayjs from 'dayjs';
import AutoPayPaymentDisplay from 'components/Autopay/AutoPayPaymentDisplay';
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

describe('<AutoPayPaymentDisplay />', () => {
  const fundingAccount = {
    bankName: 'TAB',
    numberLast4: '1234',
  };

  const firstPaymentDate = dayjs(MOCK_DATE).valueOf();

  it('should render for minimum payment', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPayPaymentDisplay
          card={{}}
          paymentType="MINIMUM_PAYMENT"
          dayOfMonth={1}
          fundingAccount={fundingAccount}
          firstPaymentDate={firstPaymentDate}
        />
      </ApolloProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  // TODO: do not render loading
  it('should render for statement balance', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPayPaymentDisplay
          card={{}}
          paymentType="STATEMENT_BALANCE"
          dayOfMonth={1}
          fundingAccount={fundingAccount}
          firstPaymentDate={firstPaymentDate}
        />
      </ApolloProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  // TODO: do not render loading
  it('should render for fixed amount', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPayPaymentDisplay
          card={{}}
          paymentType="CUSTOM_AMOUNT"
          amount="2500"
          dayOfMonth={1}
          fundingAccount={fundingAccount}
          firstPaymentDate={firstPaymentDate}
        />
      </ApolloProvider>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  // TODO: do not render loading
  it('should not diplay first payment date when new and pre-mailed', () => {
    const { asFragment } = render(
      <ApolloProvider client={client}>
        <AutoPayPaymentDisplay
          card={{
            issuanceType: IssuanceType.NEW,
            issuanceState: IssuanceState.PRE_MAILED,
          }}
          paymentType="CUSTOM_AMOUNT"
          amount="2500"
          dayOfMonth={1}
          fundingAccount={fundingAccount}
          firstPaymentDate={firstPaymentDate}
        />
      </ApolloProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
