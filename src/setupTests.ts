import '@testing-library/jest-dom';

window.scrollTo = () => {};
window.alert = () => {};
window.dataLayer = [];
global.__DEV__ = false;

// Used in react-shared-ui-library FlowManager
window.matchMedia =
  window.matchMedia ||
  function () {
    return {
      matches: false,
      addListener() {},
      removeListener() {},
    };
  };

global.window.threatmetrix = { profile: jest.fn() };

// always use mocked PageWrapper
jest.mock('./components/App/PageWrapper.tsx');

jest.mock('@bugsnag/browser', () => {
  // Require the original module to not be mocked...
  const originalModule = jest.requireActual('@bugsnag/browser');

  return {
    __esModule: true,
    ...originalModule,
    notify: jest.fn(),
  };
});

jest.mock('@segment/analytics-next', () => ({
  __esModule: true,
  AnalyticsBrowser: {
    load: jest.fn(),
  },
}));

jest.mock('@okta/okta-react', () => {
  // Require the original module to not be mocked...
  const originalModule = jest.requireActual('@okta/okta-react');

  return {
    __esModule: true,
    ...originalModule,
    useOktaAuth: () => {
      return {
        authState: { isAuthenticated: true },
      };
    },
  };
});

jest.mock('@fullstory/browser');
jest.mock('@missionlane/js-utils', () => ({
  __esModule: true,
  ...jest.requireActual('@missionlane/js-utils'),
  partOfDay: () => 'Afternoon',
}));

global.__DEV__ = true;
