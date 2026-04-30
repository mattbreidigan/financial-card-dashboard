import Bugsnag from '@bugsnag/js';
import { useOktaAuth } from '@okta/okta-react';
import { ReactNode } from 'react';
import IdleTimer from 'react-idle-timer';
import { TrackService } from 'services';

interface AppIdleTimerProps {
  children: ReactNode;
}

const IDLE_TIMEOUT = 1000 * 60 * 10;

const AppIdleTimer = ({ children }: AppIdleTimerProps) => {
  const { oktaAuth } = useOktaAuth();

  const onIdle = async () => {
    TrackService.page('Idle Logout');
    try {
      await oktaAuth.signOut();
    } catch (e: any) {
      Bugsnag.notify(e);
      return e;
    }
  };

  return (
    <IdleTimer element={document} onIdle={onIdle} timeout={IDLE_TIMEOUT}>
      {children}
    </IdleTimer>
  );
};

export default AppIdleTimer;
