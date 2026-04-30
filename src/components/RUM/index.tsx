import { init as initApm } from '@elastic/apm-rum';
import { ReactChild, ReactChildren, useEffect } from 'react';
import { version } from '../../../package.json';
import { isStaging } from 'utils/constants';

interface RUMProviderProps {
  children: ReactChild | ReactChildren;
}

const TRACING_ORIGIN_URLS = [
  process.env.REACT_APP_SERVICE_URL,
  process.env.REACT_APP_APPLY_URL,
  process.env.REACT_APP_AUTH_URL,
  process.env.REACT_APP_DASH_DOMAIN_URL,
] as string[];

// Docs: https://www.elastic.co/guide/en/apm/agent/rum-js/5.x/configuration.html
const RUMProvider = (props: RUMProviderProps) => {
  const getEnvironment = () => {
    // use staging when using staging environment for development;
    if (isStaging) return 'staging';
    return process.env.NODE_ENV === 'production' ? 'prod' : 'dev';
  };

  useEffect(() => {
    const environment = getEnvironment();
    initApm({
      serviceName: 'Card Dashboard',
      serverUrl: 'https://apm.external.gcp.pennywise.cc/',
      propagateTracestate: true,
      serviceVersion: version,
      environment,
      distributedTracingOrigins: TRACING_ORIGIN_URLS,
    });
  }, []);

  return <>{props.children}</>;
};

export { RUMProvider };
