import ChangePhoneEditButton from './ChangePhoneEditButton';

import { MockedProvider, MockedResponse } from '@apollo/client/testing';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { GET_CHANGE_PHONE_ELIGIBILITY_QUERY } from 'queries/getChangePhoneEligibilityQuery';

const TestChangePhoneEditButton = ({
  mockedResponse,
}: {
  mockedResponse: MockedResponse;
}) => (
  <MockedProvider mocks={[mockedResponse]}>
    <BrowserRouter>
      <ChangePhoneEditButton />
    </BrowserRouter>
  </MockedProvider>
);

describe('<ChangePhoneEditButton />', () => {
  test('customer with more than 1 credit card (multi-card) hides <ChangePhoneEditButton />', async () => {
    const mockedResponse = {
      request: {
        query: GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
      },
      result: {
        data: {
          creditCards: [
            { __typename: 'AccountDetails', id: '20000014787' },
            { __typename: 'AccountDetails', id: '20000014490' },
          ],
          customer: {
            contactInfo: {
              fraudRulesEligibility: { eligible: true },
            },
          },
        },
      },
    };
    render(<TestChangePhoneEditButton mockedResponse={mockedResponse} />);
    await waitFor(() =>
      expect(screen.queryByTestId('edit-link')).not.toBeInTheDocument(),
    );
  });

  test('customer with 1 credit card and fraudRulesEligibility eligible is true  shows <ChangePhoneEditButton />', async () => {
    const mockedResponse = {
      request: {
        query: GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
      },
      result: {
        data: {
          creditCards: [{ __typename: 'AccountDetails', id: '20000014787' }],
          customer: {
            contactInfo: {
              fraudRulesEligibility: { eligible: true },
            },
          },
        },
      },
    };
    render(<TestChangePhoneEditButton mockedResponse={mockedResponse} />);
    expect(await screen.findByLabelText('Edit')).toBeInTheDocument();
  });

  test('customer with 1 credit card and fraudRulesEligibility eligible is false hides <ChangePhoneEditButton />', async () => {
    const mockedResponse = {
      request: {
        query: GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
      },
      result: {
        data: {
          creditCards: [{ __typename: 'AccountDetails', id: '20000014787' }],
          customer: {
            contactInfo: {
              fraudRulesEligibility: { eligible: false },
            },
          },
        },
      },
    };
    render(<TestChangePhoneEditButton mockedResponse={mockedResponse} />);
    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument();
  });

  test('query error hides <ChangePhoneEditButton />', () => {
    const mockedResponse = {
      request: {
        query: GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
        error: new Error('test error'),
      },
    };
    render(<TestChangePhoneEditButton mockedResponse={mockedResponse} />);

    expect(screen.queryByLabelText('Edit')).not.toBeInTheDocument();
  });
});
