import React from 'react';
import { useNavigate } from 'react-router-dom-v5-compat';
import { TrackService } from 'services';
import { Link, P3, TypographyProps } from '@missionlane/compass-ui';

export interface TrackingLinkProps {
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  trackingName: string;
  trackingProperties?: Record<string, any>;
  style?: TypographyProps['style'];
}

const TrackingLink = ({
  to,
  children,
  onClick,
  trackingName,
  trackingProperties,
  style,
}: TrackingLinkProps) => {
  const navigate = useNavigate();

  function handleClick() {
    TrackService.click(trackingName, trackingProperties);

    if (to?.indexOf('http') === 0 || to?.indexOf('tel:') === 0) {
      // for external links, update the window location directly
      window.location.pathname = to;
    } else if (to) {
      navigate(to);
    }

    onClick?.();
  }

  return (
    <Link
      style={[
        {
          textDecorationLine: 'none',
        },
        style,
      ]}
      data-to={to}
      onPress={handleClick}
    >
      <P3 color="blue">{children}</P3>
    </Link>
  );
};

export default TrackingLink;
