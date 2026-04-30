import { usePrevious } from '@missionlane/react-shared-ui-library';
import BannerContainer from 'components/Banners/BannerContainer';
import ButterBar, { ButterBarState } from 'components/ButterBar/ButterBar';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { PageHeader } from './PageHeader';
import navLinks from 'utils/navLinks';
import socialLinks from 'utils/socialLinks';
import Footer from 'components/General/Footer';
import cx from 'classnames';
import { Title } from 'components/TitleBar/TitleBar';

interface PageWrapperProps {
  children: React.ReactNode;
  pageTitle?: Title;
  /**
   * Temporary solution for transition to Compass background color - once
   * all pages are using the grey background, remove this prop
   */
  greyBackground?: boolean;
}

const PageWrapper = ({
  children,
  pageTitle,
  greyBackground,
}: PageWrapperProps) => {
  const [bannerMessage, setBannerMessage] = useState<string>('');
  const [showErrorTitle, setShowErrorTitle] = useState<boolean>(false);
  const location = useLocation<{ butterBar?: ButterBarState }>();
  const { message, variant, duration } = location.state?.butterBar || {};

  // clear banner message on route change
  const prevPathName = usePrevious(location.pathname);
  useEffect(() => {
    if (bannerMessage !== '' && prevPathName !== location.pathname) {
      setBannerMessage('');
    }
  }, [location.pathname, bannerMessage]);

  const errorPageTitle = { primaryText: "It's not you. It's us." };

  return (
    <div>
      {message && (
        <ButterBar message={message} variant={variant} duration={duration} />
      )}

      <div
        id="app"
        className={cx(
          'min-vh-100 flex flex-column',
          greyBackground ? 'bg-haze-lightest' : 'bg-white',
        )}
      >
        <PageHeader pageTitle={showErrorTitle ? errorPageTitle : pageTitle} />
        <BannerContainer />

        <div className="flex-auto ph5 ph3-l">
          <div className="w-100 mw8 center pt3 pt4-l pb4">
            <BugsnagErrorBoundary
              onError={() => {
                setShowErrorTitle(true);
              }}
              FallbackComponent={GenericFallbackFull}
            >
              {children}
            </BugsnagErrorBoundary>
          </div>
        </div>
        <Footer socialLinks={socialLinks} navLinks={navLinks} />
      </div>
    </div>
  );
};

export default PageWrapper;
