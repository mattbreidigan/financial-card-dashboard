import { MockedProvider } from '@apollo/client/testing';
import { render } from '@testing-library/react';
import CagDisclosureMessage, {
  CAG_DISCLOSURE_QUERY,
} from '../CagDisclosureMessage';

const accountId = '12345';

const mockRequest = {
  query: CAG_DISCLOSURE_QUERY,
  variables: {
    accountId,
  },
};
const basicAccount = {
  id: accountId,
  statuses: {
    hasAppFraud: false,
  },
};
const mockBankDisclosure = {
  request: mockRequest,
  result: {
    data: {
      account: {
        ...basicAccount,
        product: {
          providerId: '100001',
        },
      },
    },
  },
};
describe('<CagDisclosureMessage />', () => {
  it('should have sane defaults', () => {
    const { container } = render(
      <MockedProvider mocks={[mockBankDisclosure]}>
        <CagDisclosureMessage />
      </MockedProvider>,
    );

    expect(container).toMatchSnapshot();
  });
});
