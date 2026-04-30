import { render, screen, waitFor } from '@testing-library/react';
import ChangeAddressContainer, {
  GET_CHANGE_ADDRESS_MFA_QUERY,
} from './ChangeAddressContainer';
import { MockedProvider } from '@apollo/client/testing';
import { GetChangeAddressMfaQuery_customer_contactInfo_addressChangeEligibility } from './types/GetChangeAddressMfaQuery';
import { BugsnagErrorBoundary } from '../../General/Bugsnag';

const mockUseHistoryReplace = jest.fn();
jest.mock('react-router-dom', () => {
  const original = jest.requireActual('react-router-dom');
  return {
    __esModule: true,
    ...original,
    useHistory: () => ({
      ...original.useHistory(),
      replace: mockUseHistoryReplace,
    }),
  };
});

jest.mock('utils/hooks/useAccountSummaryPath');

const createGetChangeAddressMfaQueryMock = (
  addressChangeEligibility: Omit<
    GetChangeAddressMfaQuery_customer_contactInfo_addressChangeEligibility,
    '__typename'
  >,
) => {
  return {
    request: {
      query: GET_CHANGE_ADDRESS_MFA_QUERY,
    },
    result: {
      data: {
        customer: {
          id: '12345',
          contactInfo: {
            addressChangeEligibility,
          },
        },
      },
    },
  };
};

describe('<ChangeAddressContainer/>', () => {
  test('shows <ChangeAddressForm/> when isEligible is true and and mfaRequired is false', async () => {
    render(
      <MockedProvider
        mocks={[
          createGetChangeAddressMfaQueryMock({
            isEligible: true,
            mfaRequired: false,
          }),
        ]}
      >
        <ChangeAddressContainer />
      </MockedProvider>,
    );

    await waitFor(() =>
      expect(screen.queryByText('Change Mailing Address')).toBeInTheDocument(),
    );
  });

  test('redirects to dashboard when isEligible is false', async () => {
    render(
      <MockedProvider
        mocks={[
          createGetChangeAddressMfaQueryMock({
            isEligible: false,
            mfaRequired: false,
          }),
        ]}
      >
        <ChangeAddressContainer />
      </MockedProvider>,
    );
    await waitFor(() => expect(mockUseHistoryReplace).toBeCalledWith('/'));
  });

  test('redirects to verify when isEligible is true and mfaRequired is true', async () => {
    render(
      <MockedProvider
        mocks={[
          createGetChangeAddressMfaQueryMock({
            isEligible: true,
            mfaRequired: true,
          }),
        ]}
      >
        <ChangeAddressContainer />
      </MockedProvider>,
    );
    await waitFor(() =>
      expect(mockUseHistoryReplace).toBeCalledWith('/verify', {
        from: '/change-address',
      }),
    );
  });

  test('ErrorBoundary when addressChangeEligibility is null', async () => {
    render(
      <BugsnagErrorBoundary
        FallbackComponent={() => <span>FallbackComponent</span>}
      >
        <MockedProvider
          mocks={[
            {
              request: {
                query: GET_CHANGE_ADDRESS_MFA_QUERY,
              },
              result: {
                data: {
                  customer: {
                    id: '12345',
                    contactInfo: {
                      addressChangeEligibility: null,
                    },
                  },
                },
              },
            },
          ]}
        >
          <ChangeAddressContainer />
        </MockedProvider>
        ,
      </BugsnagErrorBoundary>,
    );
    await waitFor(() =>
      expect(screen.queryByText('FallbackComponent')).toBeInTheDocument(),
    );
  });
});
