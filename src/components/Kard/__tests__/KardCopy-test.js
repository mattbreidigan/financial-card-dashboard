import { render } from '@testing-library/react';
import KardCopy from '../KardCopy';

describe('<KardCopy />', () => {
  it('should render children', () => {
    const { asFragment } = render(<KardCopy>foo</KardCopy>);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should accept className', () => {
    const { asFragment } = render(<KardCopy className="bar">foo</KardCopy>);
    expect(asFragment()).toMatchSnapshot();
  });
});
