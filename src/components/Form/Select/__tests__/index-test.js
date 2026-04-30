import { render } from '@testing-library/react';
import Select from '../index';

describe('<Select />', () => {
  it('should render sane defaults', () => {
    const { asFragment } = render(<Select />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should render placeholder', () => {
    const { asFragment } = render(<Select placeholder="foo" />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('should render children', () => {
    const { asFragment } = render(
      <Select>
        <option value="bar">baz</option>
      </Select>,
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
