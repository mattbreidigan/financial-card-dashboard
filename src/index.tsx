import { createRoot } from 'react-dom/client';
import ScrollToTop from 'components/General/ScrollToTop';
import App from 'components/App/App';
import './polyfills';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import { ApolloProvider } from '@apollo/client';
import apolloClient from 'client/apolloClient';
import { LD_CONSTANTS } from 'components/App/types/LaunchDarkly';
import { OktaSecurityProvider } from 'components/Auth/OktaSecurityProvider';
import { RiskAuthProvider } from 'components/RiskAuthProvider';
import { RUMProvider } from 'components/RUM';
import { LDProvider } from 'launchdarkly-react-client-sdk';
import { BrowserRouter } from 'react-router-dom';
import { CompatRouter } from 'react-router-dom-v5-compat';
import { RiskAuthService } from 'services/RiskAuthService';
import { flags } from './flags';

const rootContainer = document.getElementById('root');

if (rootContainer === null) {
  throw new Error('Root container missing in index.html');
}

const root = createRoot(rootContainer);

root.render(
  <BugsnagErrorBoundary FallbackComponent={GenericFallbackFullPage}>
    <LDProvider
      clientSideID={process.env.REACT_APP_LAUNCHDARKLY_CLIENT_ID as string}
      user={{ key: LD_CONSTANTS.preAuthUserKey, anonymous: true }}
      flags={flags}
    >
      <ApolloProvider client={apolloClient}>
        <BrowserRouter>
          <CompatRouter>
            <RUMProvider>
              <OktaSecurityProvider>
                <RiskAuthProvider riskAuth={RiskAuthService}>
                  <ScrollToTop>
                    <App />
                  </ScrollToTop>
                </RiskAuthProvider>
              </OktaSecurityProvider>
            </RUMProvider>
          </CompatRouter>
        </BrowserRouter>
      </ApolloProvider>
    </LDProvider>
  </BugsnagErrorBoundary>,
);
