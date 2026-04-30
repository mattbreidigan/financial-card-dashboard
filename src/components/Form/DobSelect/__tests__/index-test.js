import { DobSelect } from '../index';
import { render } from '@testing-library/react';

describe('<DateSelect />', () => {
  it('should render sane defaults', () => {
    const { asFragment } = render(<DobSelect />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should render errors and error class', () => {
    const { asFragment } = render(<DobSelect errors={['foo']} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
