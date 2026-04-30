import { render } from '@testing-library/react';
import ActivationSuccess from '../ActivationSuccess';

describe('<ActivationSuccess />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(<ActivationSuccess />);

    expect(asFragment()).toMatchSnapshot();
  });
});
