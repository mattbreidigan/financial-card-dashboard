import { render } from '@testing-library/react';
import BankCheck from '../BankCheck';

describe('<BankCheck />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(<BankCheck />);
    expect(asFragment()).toMatchSnapshot();
  });
});
