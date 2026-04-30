import { SecureRoute } from '@okta/okta-react';
import { LoadingPage } from '../General/Loading';
import { useRiskAuth } from '../RiskAuthProvider';

export const ProtectedRoute: typeof SecureRoute = ({ children, ...props }) => {
  const { isAuthenticated } = useRiskAuth();
  return (
    <SecureRoute {...props}>
      {isAuthenticated ? children : <LoadingPage />}
    </SecureRoute>
  );
};
