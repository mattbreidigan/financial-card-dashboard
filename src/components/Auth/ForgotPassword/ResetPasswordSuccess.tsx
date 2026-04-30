import ForgotPasswordContainer from './ForgotPasswordContainer';
import { Button } from '@missionlane/react-shared-ui-library';
import { useHistory } from 'react-router-dom';
import { useEffect } from 'react';
import { TrackService } from 'services';

const ResetPasswordSuccess = () => {
  const history = useHistory();

  useEffect(() => {
    TrackService.page('Reset Password Success');
  }, []);

  return (
    <ForgotPasswordContainer
      signInButtonHeader={false}
      header={'Password Reset Success!'}
    >
      <div>Your password has been successfully reset.</div>
      <Button
        className="center w-100 w-auto-ns db mt4"
        onClick={() => {
          history.push('/signin');
        }}
      >
        Back to Sign in
      </Button>
    </ForgotPasswordContainer>
  );
};

export default ResetPasswordSuccess;
