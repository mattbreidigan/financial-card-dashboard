import { useFlags } from 'launchdarkly-react-client-sdk';
import * as FullStory from '@fullstory/browser';
import * as Braze from '@braze/web-sdk';
import { useEffect } from 'react';

import Routes from './Routes/Routes';
import AppIdleTimer from './AppIdleTimer';
import CookieManager from '../Auth/CookieManager';
import DownForMaintenanceFallback from '../GenericFallbacks/DownForMaintenanceFallback';

import './App.css';
import '../../css/_overrides.css';

// Initialize FullStory
FullStory.init({
  orgId: process.env.REACT_APP_FULLSTORY_ORG_ID as string,
  devMode: process.env.NODE_ENV !== 'production',
});

// initialize Braze
Braze.initialize(process.env.REACT_APP_BRAZE_API_KEY || '', {
  baseUrl: process.env.REACT_APP_BRAZE_SDK_URL || '',
  allowUserSuppliedJavascript: true,
  enableLogging: process.env.NODE_ENV !== 'production',
});

const App = () => {
  const { showScheduledMaintenanceOutage } = useFlags();

  const showMaintenanceFallback =
    showScheduledMaintenanceOutage &&
    showScheduledMaintenanceOutage.name !== 'OFF';

  useEffect(() => {
    Braze.subscribeToInAppMessage((inAppMessage) => {
      Braze.showInAppMessage(inAppMessage);
      Braze.logInAppMessageImpression(inAppMessage);
    });
    Braze.openSession();
  }, []);

  return (
    <AppIdleTimer>
      {/* CookieManager sets the id_token as a cookie after Okta authentication. Can we move this to our custom LoginCallback component? */}
      <CookieManager />

      {showMaintenanceFallback ? (
        <DownForMaintenanceFallback
          featureFlagData={showScheduledMaintenanceOutage}
        />
      ) : (
        <Routes />
      )}
    </AppIdleTimer>
  );
};

export default App;
