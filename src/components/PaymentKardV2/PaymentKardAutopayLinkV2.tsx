import React from 'react';
import TrackingLink, {
  TrackingLinkProps,
} from 'components/General/TrackingLink';

interface Props {
  trackingProperties: TrackingLinkProps['trackingProperties'];
  autopayOn?: boolean;
}

const PaymentKardAutopayLinkV2 = ({ trackingProperties, autopayOn }: Props) => {
  const autopayUrl = autopayOn
    ? '../payments/manage-auto-pay'
    : '../payments/add-auto-pay';

  const autopayLinkText = autopayOn ? 'Autopay: On' : 'Autopay: Off';
  return (
    <TrackingLink
      to={autopayUrl}
      trackingName="Payments Overview"
      trackingProperties={trackingProperties}
    >
      {autopayLinkText}
    </TrackingLink>
  );
};

export default PaymentKardAutopayLinkV2;
