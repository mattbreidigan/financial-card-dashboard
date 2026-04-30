import KardHeading from '../KardHeading';
import { render } from '@testing-library/react';

describe('<KardHeading />', () => {
  it('should render children', () => {
    const { asFragment } = render(<KardHeading>foo</KardHeading>);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should accept className', () => {
    const { asFragment } = render(
      <KardHeading className="bar">foo</KardHeading>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
