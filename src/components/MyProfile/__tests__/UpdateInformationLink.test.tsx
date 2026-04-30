import { render, screen } from '@testing-library/react';
import UpdateInformationLink from '../UpdateInformationLink';

describe('<UpdateInformationLink />', () => {
  it('renders', async () => {
    const { container } = render(<UpdateInformationLink />);
    expect(
      screen.getByText(
        'Questions about updating your profile info? Check out this article',
      ),
    ).toBeInTheDocument();
    expect(container).toMatchSnapshot();
  });
});
