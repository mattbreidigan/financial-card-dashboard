import { render, screen } from '@testing-library/react';
import MaintenanceBanner from './MaintenanceBanner';

const warningMessage = 'this should be a warning to all.';

describe('<MaintenanceBanner/> with Custom Variation', () => {
  test('banner text is displayed', () => {
    const banner = {
      level: 'warning' as const,
      text: warningMessage,
    };

    render(<MaintenanceBanner banner={banner} />);
    const bannerElement = screen.getByRole('alert');
    expect(bannerElement).toBeInTheDocument();
    expect(bannerElement).toHaveTextContent(banner.text);
  });

  test('link is rendered if banner url is defined', () => {
    const banner = {
      level: 'warning' as const,
      text: warningMessage,
      url: 'missionlane.com',
      urlText: 'Mission Lane',
    };

    render(<MaintenanceBanner banner={banner} />);

    const link = screen.getByRole('link');

    expect(link).toBeInTheDocument();
    expect(link).toHaveTextContent(banner.urlText);
    // expect(link).toHaveAttribute('href', banner.url); // compass-ui v0.4.3 uses an onpress handler instead of rendering an <a>, so we can't test this yet. Later verisons of compass allow us to use <a>
  });
});
