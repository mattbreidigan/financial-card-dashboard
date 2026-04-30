import { useRiskAuth } from '../RiskAuthProvider';
import OTPRequestPage from '../Auth/Login/OTPRequestPage';
import PageWrapper from 'components/App/PageWrapper';

export const MfaRequestPage = () => {
  const { otpCancel, factors } = useRiskAuth();

  if (!factors) {
    otpCancel();
  }

  return (
    <PageWrapper>
      <OTPRequestPage tmxFactors={factors} onCancel={otpCancel} />
    </PageWrapper>
  );
};
