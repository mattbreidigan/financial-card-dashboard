import { fireEvent, render, screen } from '@testing-library/react';
import { AddAccountBannerStatuses } from '../AddAccountBanner';
import AddAccountBanner from '../AddAccountBanner';

describe('<AddAccountBanner />', () => {
  test('renders with success message', () => {
    const { asFragment } = render(
      <AddAccountBanner
        bannerStatus={AddAccountBannerStatuses.SUCCESS}
        closeBanner={() => {}}
        setShowPlaidModal={() => {}}
      />,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  test('renders with error message', () => {
    const { asFragment } = render(
      <AddAccountBanner
        bannerStatus={AddAccountBannerStatuses.ERROR}
        closeBanner={() => {}}
        setShowPlaidModal={() => {}}
      />,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  test('click on close icon hides the banner', () => {
    const onClose = jest.fn();
    render(
      <AddAccountBanner
        bannerStatus={AddAccountBannerStatuses.SUCCESS}
        closeBanner={onClose}
        setShowPlaidModal={() => {}}
      />,
    );

    const closeIcon = screen.getByTestId('close-icon');
    expect(closeIcon).toBeDefined();

    fireEvent.click(closeIcon);
    expect(onClose).toHaveBeenCalled();
  });
});
