import { useEffect, useState } from 'react';
import { H4, Link, P4, B } from '@missionlane/compass-ui';
import FeatureContainer from '../FeatureContainer';
import {
  MultifactorAuthenticationState,
  OtpFactor,
} from 'services/RiskAuthService';
import VerifyRequestCode from '../VerifyRequestCode/VerifyRequestCode';
import { VerifyEnterCode } from '../VerifyEnterCode/VerifyEnterCode';
import { useHistory, useLocation } from 'react-router-dom';
import { TrackService } from 'services';
import { BugsnagErrorBoundary } from '../../General/Bugsnag';
import GenericFallbackFull from '../../GenericFallbacks/GenericFallbackFull';
import { useFlags } from 'launchdarkly-react-client-sdk';

const FEATURES_WITH_MFA = ['/change-address'] as const;

interface FROM_FEATURES_WITH_MFA_LOCATION {
  from: typeof FEATURES_WITH_MFA[number];
}

const MfaContainer = () => {
  const [mfaState, setMfaState] = useState<MultifactorAuthenticationState>();
  const [selectedOtpFactor, setSelectedOtpFactor] = useState<OtpFactor>();
  const location = useLocation<FROM_FEATURES_WITH_MFA_LOCATION>();
  const history = useHistory();
  const { showMulticardExperience } = useFlags();

  useEffect(() => {
    if (!FEATURES_WITH_MFA.includes(location.state?.from)) {
      history.push('/');
    }
  }, []);

  const renderStep = () => {
    switch (mfaState) {
      case 'MFA_CHALLENGE': {
        return (
          <VerifyEnterCode
            onSuccess={handleSuccess}
            selectedOtpFactor={selectedOtpFactor}
          />
        );
      }
      default:
        return (
          <VerifyRequestCode
            onChangeMfaState={handleChangeMfaState}
            onSetSelectedOtpFactor={handleSetSelectedOtpFactor}
          />
        );
    }
  };

  const handleChangeMfaState = (
    newMfaState: MultifactorAuthenticationState,
  ) => {
    setMfaState(newMfaState);
  };

  const handleSuccess = () => {
    const redirect = location.state.from;
    if (redirect) {
      history.push(redirect);
    }
  };

  const handleBackToDash = () => {
    TrackService.click('Back to Dashboard');
    history.replace('/');
  };

  const handleSetSelectedOtpFactor = (newSelectedOtpFactor: OtpFactor) => {
    setSelectedOtpFactor(newSelectedOtpFactor);
  };

  return (
    <FeatureContainer>
      {!showMulticardExperience && (
        <P4>
          <Link onPress={handleBackToDash}>Back to dashboard</Link>
        </P4>
      )}
      <H4>
        <B>Verify</B>
      </H4>
      <div className="mt4"> {renderStep()}</div>
    </FeatureContainer>
  );
};

const MfaContainerWithAccountDetailsProvider = () => (
  <BugsnagErrorBoundary FallbackComponent={GenericFallbackFull}>
    <MfaContainer />
  </BugsnagErrorBoundary>
);

export default MfaContainerWithAccountDetailsProvider;
