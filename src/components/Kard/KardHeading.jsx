import React from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';

const KardHeading = ({ children, className, id }) => (
  <h4 id={id} className={cx('mb2', className)}>
    {children}
  </h4>
);

KardHeading.defaultProps = {
  className: '',
};

KardHeading.propTypes = {
  className: PropTypes.string,
  id: PropTypes.string,
};

export default KardHeading;
