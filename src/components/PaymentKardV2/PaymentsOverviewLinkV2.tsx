import React from 'react';
import TrackingLink, {
  TrackingLinkProps,
} from 'components/General/TrackingLink';

interface Props {
  trackingProperties: TrackingLinkProps['trackingProperties'];
}

const PaymentsOverviewLinkV2 = ({ trackingProperties }: Props) => {
  return (
    <TrackingLink
      to="../payments"
      trackingName="Payments Overview"
      trackingProperties={trackingProperties}
    >
      Payments overview
    </TrackingLink>
  );
};

export default PaymentsOverviewLinkV2;
