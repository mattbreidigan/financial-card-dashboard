import { render } from '@testing-library/react';
import AccountInformationProvider, {
  AccountInformationContext,
} from 'components/AccountInformation/AccountInformationProvider';
import { useContext, useEffect, useState } from 'react';
import { ACCOUNT_INFORMATION_QUERY } from './queries';
import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { act } from 'react-dom/test-utils';
import { AccountInformation } from './types/AccountInformation';

const accountId = '12345';
const refetches = 5;
const refetchInterval = 10;
const testDelayTime = refetchInterval * refetches * 2;

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: accountId, accountLoading: false }),
}));
jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: () => ({ acctInfoRefresh: true }),
}));

const defaultData: AccountInformation = {
  accountInformation: {
    __typename: 'AccountInformation',
    currentBalance: 12345,
    availableCredit: 12345,
  },
};

/**
 * Create a mock for each call of the query. Subsequent
 * data responses can be changed after n calls to mock
 * server data changing between calls.
 */
const getMocks = (
  totalCalls: number,
  mockFn: () => void,
  shouldChangeOnCall = -1,
  newData = defaultData,
): MockedResponse<AccountInformation>[] =>
  [...Array(totalCalls + 1).keys()].map((callCount) => {
    let resultData = {
      data: callCount >= shouldChangeOnCall ? newData : defaultData,
    };
    let result =
      callCount > 0
        ? () => {
            mockFn();
            return resultData;
          }
        : () => resultData;

    return {
      request: {
        query: ACCOUNT_INFORMATION_QUERY,
        variables: {
          accountId,
        },
      },
      result,
    };
  });

describe('AccountInformationProvider', () => {
  // TODO - this test should be re-enabled as soon as possible.
  // The test fails because there isn't a way to mock the network
  // status of the mocked query response. When refreshing context,
  // the provider waits until the network status is "ready".
  // The test is passing if you disable this wait time in the
  // provider.
  it.skip('should refetch account information query 5 times', async () => {
    const refetchFn = jest.fn();
    const mocks = getMocks(refetches, refetchFn);

    render(
      <MockedProvider mocks={mocks}>
        <AccountInformationProvider>
          <AccountInfoPoll />
        </AccountInformationProvider>
      </MockedProvider>,
    );

    await act(async () => {
      await new Promise((r) => setTimeout(r, testDelayTime));
    });

    expect(refetchFn).toHaveBeenCalledTimes(refetches);
  });
});

// Component that enables query polling on mount, then starts polling
const AccountInfoPoll = () => {
  const { refreshEnabled, enableRefresh, refresh } = useContext(
    AccountInformationContext,
  );
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setEnabled(true);
      enableRefresh?.();
    }
  }, [enableRefresh]);

  useEffect(() => {
    if (refreshEnabled) {
      refresh?.({ refetchInterval, refetches });
    }
  }, [refreshEnabled]);

  return <></>;
};
