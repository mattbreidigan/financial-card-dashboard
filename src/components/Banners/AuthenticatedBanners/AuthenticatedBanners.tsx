import ReplacementCardBanner from './ReplacementCardBanner';
import { useRiskAuth } from 'components/RiskAuthProvider';

const AuthenticatedBanners = () => {
  const { isAuthenticated } = useRiskAuth();

  if (!isAuthenticated) return null;

  return (
    <div>
      <ReplacementCardBanner />
    </div>
  );
};

export default AuthenticatedBanners;
