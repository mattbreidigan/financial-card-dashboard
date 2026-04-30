import { MemoryRouter } from 'react-router-dom';
import Confirmation from '../AddAccountConfirmation';
import { render } from '@testing-library/react';

jest.mock('components/Auth/AccountContext', () => ({
  useAccount: () => ({ accountId: '12345' }),
}));

describe('<Confirmation />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <Confirmation />
      </MemoryRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
