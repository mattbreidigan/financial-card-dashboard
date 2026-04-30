import React from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import cx from 'classnames';
import { TrackService } from 'services';
import { useAccountSummaryPath } from 'utils/hooks/useAccountSummaryPath';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

const DEFAULT_CLASS_NAME = 'text-button blue hover-indigo tp-all td-1 pointer';

const CancelLink = ({ to, className, linkOnClick, trackingName }) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const accountSummaryPath = useAccountSummaryPath();
  const location = useLocation();
  if (typeof linkOnClick === 'function') {
    const onClick = (e) => {
      e.preventDefault();
      linkOnClick();
    };

    return (
      <a onClick={onClick} className={cx(className, DEFAULT_CLASS_NAME)}>
        Cancel
      </a>
    );
  }

  if (to) {
    return (
      <Link
        onClick={() =>
          trackingName &&
          TrackService.click(trackingName, customerAndAccountIds)
        }
        to={to}
        className={cx(className, DEFAULT_CLASS_NAME)}
      >
        Cancel
      </Link>
    );
  }

  if (location.state && location.state.referrer) {
    let toLink = location.state.referrer;
    if (location.state.prevState) {
      toLink = {
        pathname: location.state.referrer,
        state: location.state.prevState,
      };
    }
    return (
      <Link to={toLink} className={cx(className, DEFAULT_CLASS_NAME)}>
        Cancel
      </Link>
    );
  }

  return (
    <Link to={accountSummaryPath} className={cx(className, DEFAULT_CLASS_NAME)}>
      Cancel
    </Link>
  );
};

CancelLink.defaultProps = {
  to: null,
  className: '',
};

CancelLink.propTypes = {
  to: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  className: PropTypes.string,
  linkOnClick: PropTypes.func,
  trackingName: PropTypes.string,
};

export default CancelLink;
