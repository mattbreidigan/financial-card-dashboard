import GenericFallbackFull from '../GenericFallbackFull';
import { fireEvent, render } from '@testing-library/react';

document.querySelector = jest.fn(() => {
  scrollTo: jest.fn();
});

const ON_BACK_BUTTON_PRESS = jest.fn();
describe('GeneralFallbackFull', () => {
  test('renders correctly', () => {
    const { asFragment } = render(<GenericFallbackFull />);
    expect(asFragment()).toMatchSnapshot();
  });
  test('renders back button', () => {
    const { getByRole } = render(<GenericFallbackFull />);
    const button = getByRole('button', {
      name: /back/i,
    });
    expect(button).toBeInTheDocument();
  });
  test('onBackButtonPress prop', () => {
    const { getByRole } = render(
      <GenericFallbackFull onBackButtonPress={ON_BACK_BUTTON_PRESS} />,
    );
    const button = getByRole('button', {
      name: /back/i,
    });
    fireEvent.click(button);
    expect(ON_BACK_BUTTON_PRESS).toBeCalled();
  });
});
