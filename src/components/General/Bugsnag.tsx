import React from 'react';
import Bugsnag from '@bugsnag/js';
import BugsnagPluginReact, {
  BugsnagErrorBoundary,
} from '@bugsnag/plugin-react';

const BugsnagClient = Bugsnag.start({
  apiKey: 'f04ad031477db4b294bd11fb2b635b60',
  plugins: [new BugsnagPluginReact()],
  releaseStage:
    window.location.host === 'dashboard.missionlane-staging.com'
      ? 'staging'
      : process.env.NODE_ENV,
  enabledReleaseStages: ['production', 'staging', 'development'],
});

const ErrorBoundary: BugsnagErrorBoundary =
  Bugsnag.getPlugin('react')!!.createErrorBoundary(React);

export interface FallbackComponentProps {
  error: Error;
  info: React.ErrorInfo;
  clearError: () => void;
}

export { ErrorBoundary as BugsnagErrorBoundary, BugsnagClient };
