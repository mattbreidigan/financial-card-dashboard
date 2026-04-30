import { MockedProvider } from '@apollo/client/testing';
import { render } from '@testing-library/react';
import { GET_CUSTOMER_ID_QUERY } from 'components/BankAccount/queries';
import EducationKard from '../index';

const mockCustomerIdQuery = {
  request: {
    query: GET_CUSTOMER_ID_QUERY,
  },
  result: {
    data: {
      customer: {
        id: '1234',
      },
    },
  },
};

const setup = () =>
  render(
    <MockedProvider mocks={[mockCustomerIdQuery]}>
      <EducationKard />
    </MockedProvider>,
  );

describe('<EducationKard />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = setup();
    expect(asFragment()).toMatchSnapshot();
  });
});
