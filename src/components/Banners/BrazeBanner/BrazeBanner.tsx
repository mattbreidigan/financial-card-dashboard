import MaintenanceBanner from '../MaintenanceBanner/MaintenanceBanner';
import { getBrazeMaintanenceBanners } from './utils';

export const BrazeBanner = () => {
  // for now, we only use the first banner in the array of Braze banners
  const [firstBrazeBanner] = getBrazeMaintanenceBanners();

  return (
    <div>
      {firstBrazeBanner && <MaintenanceBanner banner={firstBrazeBanner} />}
    </div>
  );
};
