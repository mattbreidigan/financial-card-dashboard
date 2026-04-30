import AuthenticatedBanners from './AuthenticatedBanners/AuthenticatedBanners';
import { BrazeBanner } from './BrazeBanner/BrazeBanner';

const BannerContainer = () => {
  return (
    <>
      <BrazeBanner />
      <AuthenticatedBanners />
    </>
  );
};

export default BannerContainer;
