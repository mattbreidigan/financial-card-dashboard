import React from 'react';
import PropTypes from 'prop-types';
import { useHistory } from 'react-router-dom';
import cx from 'classnames';
import { TrackService } from 'services';

/**
 * @deprecated use TrackingLink.tsx instead for React Router 5 CompatRoute screens, or React Router 6 screens
 */
const TrackingLinkV5 = ({
  to,
  children,
  className,
  onClick,
  trackingName,
  trackingProperties = {},
  openNewTab = false,
}) => {
  const history = useHistory();
  const handleClick = async () => {
    if (trackingName) {
      TrackService.click(trackingName, trackingProperties);
    }
    if (onClick) {
      onClick();
    }
    if (
      to &&
      typeof to === 'string' &&
      (to.indexOf('http') === 0 || to.indexOf('tel:') === 0)
    ) {
      if (!openNewTab) {
        window.location = to;
        return;
      } else {
        window.open(to);
        return;
      }
    }
    history.push(to);
  };

  return (
    <a
      onClick={handleClick}
      data-to={typeof to === 'string' ? to : null}
      className={cx(className, 'pv2 pointer link blue hover-indigo sans-serif')}
    >
      {children}
    </a>
  );
};

TrackingLinkV5.defaultProps = {
  className: '',
  onClick: () => {
    /* */
  },
};

TrackingLinkV5.propTypes = {
  className: PropTypes.string,
  to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  children: PropTypes.node.isRequired,
  trackingName: PropTypes.string.isRequired,
};

export default TrackingLinkV5;
