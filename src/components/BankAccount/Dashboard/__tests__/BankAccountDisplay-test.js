import { MemoryRouter } from 'react-router-dom';
import BankAccountDisplay from '../BankAccountDisplay';
import mockNode from '../../../../test-utils/mocks/mockNode';
import { render } from '@testing-library/react';

const createNodeMock = (element) => {
  if (element.type === 'div') {
    return mockNode;
  }
  return null;
};

describe('<BankAccountDisplay />', () => {
  it('should have sane defaults', () => {
    const fundingAccount = {
      bankName: 'Test Bank',
      numberLast4: '1234',
    };

    const { asFragment } = render(
      <MemoryRouter>
        <BankAccountDisplay fundingAccount={fundingAccount} />
      </MemoryRouter>,
      { createNodeMock },
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
