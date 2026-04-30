import React from 'react';
import PropTypes from 'prop-types';
import { Icon, Spacer } from '@missionlane/compass-ui';

const ScheduledPaymentsModalLink = ({
  amountOfPayments,
  onShowScheduledPaymentsModal,
}) => (
  <a
    className="flex link pointer blue hover-indigo"
    onClick={onShowScheduledPaymentsModal}
  >
    <Icon name="calendar" color="blue" />
    <Spacer size="xs" />
    {`${amountOfPayments} payment${amountOfPayments > 1 ? 's' : ''} scheduled`}
  </a>
);
ScheduledPaymentsModalLink.defaultProps = {
  onShowScheduledPaymentsModal: undefined,
};

ScheduledPaymentsModalLink.propTypes = {
  amountOfPayments: PropTypes.number.isRequired,
  onShowScheduledPaymentsModal: PropTypes.func,
};

export default ScheduledPaymentsModalLink;
