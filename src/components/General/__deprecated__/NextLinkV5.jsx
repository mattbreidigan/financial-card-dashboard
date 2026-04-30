import cx from 'classnames';
import PropTypes from 'prop-types';
import TrackingLink from './TrackingLinkV5';
import { Icon } from '@missionlane/compass-ui';

/**
 * @deprecated use NextLink.tsx instead for React Router 5 CompatRoute screens, or React Router 6 screens
 */
const NextLinkV5 = ({
  to,
  children,
  onClick,
  trackingName,
  trackingProperties = {},
  className = '',
  openNewTab = false,
}) => (
  <TrackingLink
    to={to}
    onClick={onClick}
    trackingName={trackingName}
    trackingProperties={trackingProperties}
    className={cx('flex items-center tp-all td-1', className)}
    openNewTab={openNewTab}
  >
    {children}
    <Icon name="forward" color="blue" />
  </TrackingLink>
);

NextLinkV5.propTypes = {
  trackingName: PropTypes.string,
  to: PropTypes.string,
  onClick: PropTypes.func,
};

export default NextLinkV5;
