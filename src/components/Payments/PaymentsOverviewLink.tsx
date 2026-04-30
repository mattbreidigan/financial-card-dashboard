import { TrackingLinkProps } from 'components/General/TrackingLink';
import NextLink from 'components/General/__deprecated__/NextLinkV5';

interface Props {
  className?: string;
  trackingProperties: TrackingLinkProps['trackingProperties'];
}

export const PaymentsOverviewLink = ({
  className,
  trackingProperties,
}: Props) => (
  <NextLink
    to="payments"
    className={className}
    trackingName="Payments Overview"
    trackingProperties={trackingProperties}
  >
    Payments overview
  </NextLink>
);
