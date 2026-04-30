import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import BankAccountItem from '../BankAccountItem';
import mockNode from '../../../../test-utils/mocks/mockNode';

const createNodeMock = (element) => {
  if (element.type === 'div') {
    return mockNode;
  }
  return null;
};

describe('<BankAccountItem />', () => {
  it('should have sane defaults', () => {
    const fundingAccount = {
      id: 123,
      bankName: 'Test Bank',
      numberLast4: '1234',
      isDefault: false,
    };

    const { asFragment } = render(
      <MemoryRouter>
        <BankAccountItem
          fundingAccount={fundingAccount}
          last={false}
          isDefault={false}
        />
      </MemoryRouter>,
      { createNodeMock },
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
