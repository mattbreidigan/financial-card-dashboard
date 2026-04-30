import Bugsnag from '@bugsnag/js';

import { AnalyticsBrowser, EventProperties } from '@segment/analytics-next';
import * as FullStory from '@fullstory/browser';

const analytics = AnalyticsBrowser.load({
  writeKey: process.env.REACT_APP_SEGMENT_WRITE_KEY || '',
});

/*
Note: Client-side integration which exposes the "Write Key" in the browser.
REACT_APP_SEGMENT_WRITE_KEY can be found in Github but .env files. Here are the reasons this is ok-
1. This key only allows a user to write to segment's servers and not read any data.
2. The data itself only contains events such as "clicking" and "views" which is not high risk
https://segment.com/docs/connections/sources/catalog/libraries/website/javascript/quickstart/
 */

class TrackingServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'TrackingServiceError';
  }
}

const identify = (userId: string, email?: string | null) => {
  try {
    analytics.identify(userId, { email });
  } catch (e: any) {
    Bugsnag.notify(
      new TrackingServiceError(
        `TrackService.identify could not call analytics.identify: ${e.message}`,
      ),
    );
  }
};

const page = (name: string, properties?: Record<string, any>) => {
  try {
    analytics.page('Page Viewed', name, properties);
    FullStory.event('Page Viewed', { ...properties, name });
  } catch (e: any) {
    Bugsnag.notify(
      new TrackingServiceError(
        `TrackService.page could not call analytics.page: ${e.message}`,
      ),
    );
  }
};

const modal = (name: string, properties?: Record<string, any>) => {
  try {
    analytics.track('Modal Viewed', { ...properties, name });
    FullStory.event('Modal Viewed', { ...properties, name });
  } catch (e: any) {
    Bugsnag.notify(
      new TrackingServiceError(
        `TrackService.modal could not call analytics.track: ${e.message}`,
      ),
    );
  }
};

const click = (name: string, properties?: Record<string, any>) => {
  try {
    analytics.track('Click', { ...properties, name });
    FullStory.event('Click', { ...properties, name });
  } catch (e: any) {
    Bugsnag.notify(
      new TrackingServiceError(
        `TrackService.click could not call analytics.track: ${e.message}`,
      ),
    );
  }
};

const track = ({
  event,
  properties,
}: {
  event: string;
  properties?: EventProperties;
}) => {
  try {
    analytics.track(event, properties);
  } catch (e: any) {
    Bugsnag.notify(
      new TrackingServiceError(
        `TrackService.track could not call analytics.track: ${e.message}`,
      ),
    );
  }
};

export default {
  identify,
  page,
  modal,
  click,
  track,
};
