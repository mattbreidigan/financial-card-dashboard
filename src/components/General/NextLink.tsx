import { Icon, Spacer } from '@missionlane/compass-ui';
import TrackingLink, { TrackingLinkProps } from './TrackingLink';

const NextLink = ({
  to,
  children,
  onClick,
  trackingName,
  style,
}: TrackingLinkProps) => (
  <TrackingLink
    to={to}
    onClick={onClick}
    trackingName={trackingName}
    style={style}
  >
    <div className="inline-flex items-center">
      {children}
      <Spacer size="xs" />
      <Icon name="forward" color="blue" />
    </div>
  </TrackingLink>
);

export default NextLink;
