import { Notification, Link } from '@missionlane/compass-ui';
import { NotificationLevel } from '@missionlane/compass-ui/lib/typescript/components/Notification/types';
import { TrackService } from 'services';

export interface Banner {
  level: NotificationLevel;
  text: string;
  url?: string;
  urlText?: string;
}
interface Props {
  banner: Banner;
}

const MaintenanceBanner = ({ banner }: Props) => {
  function handleLinkPress() {
    window.open(banner.url, '_blank');
    TrackService.click('Maintanence Banner link clicked.');
  }

  return (
    <Notification level={banner.level} show variant="banner">
      {banner.text}
      {banner.url && (
        <>
          {' '}
          <Link onPress={handleLinkPress}>{banner.urlText}</Link>
        </>
      )}
    </Notification>
  );
};

export default MaintenanceBanner;
