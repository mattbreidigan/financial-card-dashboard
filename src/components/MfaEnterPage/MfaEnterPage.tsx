import { useRiskAuth } from '../RiskAuthProvider';
import OTPEnterPage from '../Auth/Login/OTPEnterPage';
import PageWrapper from 'components/App/PageWrapper';

export const MfaEnterPage = () => {
  const { otpCancel, selectedFactor } = useRiskAuth();

  if (!selectedFactor) {
    otpCancel();
  }

  return (
    <PageWrapper>
      <OTPEnterPage tmxFactor={selectedFactor} onCancel={otpCancel} />
    </PageWrapper>
  );
};
