import React from 'react';
import PropTypes from 'prop-types';

import TrackingLink from '../General/__deprecated__/TrackingLinkV5';

const PaymentLink = ({
  pathname,
  state,
  children,
  className,
  trackingProperties,
}) => (
  <TrackingLink
    to={{ pathname, state }}
    className={className}
    trackingName="Make Payment"
    trackingProperties={trackingProperties}
  >
    {children}
  </TrackingLink>
);

PaymentLink.defaultProps = {
  className: '',
};

PaymentLink.propTypes = {
  pathname: PropTypes.string,
  state: PropTypes.shape({
    text: PropTypes.string,
    referrer: PropTypes.string,
  }).isRequired,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
};

export default PaymentLink;
