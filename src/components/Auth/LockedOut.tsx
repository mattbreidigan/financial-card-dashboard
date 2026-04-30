import { useEffect } from 'react';
import { ErrorPanel } from '@missionlane/react-shared-ui-library';
import LoginContainer from './Login/LoginContainer';
import { TrackService } from 'services';

const LockedOut = () => {
  useEffect(() => {
    TrackService.page('Locked Out');
  }, []);

  return (
    <LoginContainer>
      <ErrorPanel errors="For your security, you are prevented from trying to sign in again right now. Try again in 30 minutes." />
    </LoginContainer>
  );
};

export default LockedOut;
