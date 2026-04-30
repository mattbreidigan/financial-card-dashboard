import { getOriginalUriRedirect, isMissionLaneUrl } from '../helpers';

const invalidMissionLaneUrls = [
  'https://dashboard.ml.com',
  'https://apply.missonlane-dev.com',
  'https://very.dangerous-site.com',
  'http://missionlane.fraudulent-subdomain.com',
  'https://missionlane.com.haxxors',
];

const validMissionLaneUrls = [
  'https://dashboard.missionlane-dev.com',
  'https://dashboard.missionlane-staging.com',
  'https://dashboard.missionlane.com',
  'https://apply.missionlane.com',
  'https://test123.missionlane-dev.com',
  'https://apply.missionlane-staging.com/flow/application?campaign=12345',
  'https://missionlane.com?campaign=12345',
  'http://dashboard.missionlane.com',
  'http://missionlane.com',
];

describe('RiskAuthProvider helpers', () => {
  describe('isMissionLaneUrl()', () => {
    it.each(invalidMissionLaneUrls)(
      'rejects urls that do not have a valid mission lane subdomain',
      (url) => {
        expect(isMissionLaneUrl(url)).toBeFalsy();
      },
    );
    it.each(validMissionLaneUrls)(
      'accepts urls with valid mission lane subdomains',
      (url) => {
        expect(isMissionLaneUrl(url)).toBeTruthy();
      },
    );
  });

  describe('getOriginalUriRedirect()', () => {
    describe('with an empty redirectTo param', () => {
      it('returns the originalUri as the url', () => {
        const uriRedirect = getOriginalUriRedirect('/payments');
        expect(uriRedirect.url).toBe('/payments');
      });
      it('returns the originalUri without the loginIntention param as the url', () => {
        const uriRedirect = getOriginalUriRedirect(
          '/payments?loginIntention=TEST',
        );
        expect(uriRedirect.url).toBe('/payments');
      });
      it('returns the originalUri with any additional params as the url', () => {
        const uriRedirect = getOriginalUriRedirect(
          '/payments?loginIntention=TEST&searchParam=test',
        );
        expect(uriRedirect.url).toBe('/payments?searchParam=test');
        const uriRedirect2 = getOriginalUriRedirect(
          '/payments?searchParam=test&loginIntention=TEST',
        );
        expect(uriRedirect2.url).toBe('/payments?searchParam=test');
      });
      it('returns isExternal: false', () => {
        const uriRedirect = getOriginalUriRedirect(
          '/payments?loginIntention=TEST&searchParam=test',
        );
        expect(uriRedirect.isExternal).toBe(false);
      });
    });

    describe('with an invalid redirectTo param', () => {
      const invalidRedirectTo = invalidMissionLaneUrls[0];
      it('returns the originalUri without the loginIntention or redirectTo params as the url', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?loginIntention=TEST&redirectTo=${invalidRedirectTo}`,
          invalidRedirectTo,
        );
        expect(uriRedirect.url).toBe('/payments');
      });
      it('returns the originalUri with any additional params as the url', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?loginIntention=TEST&redirectTo=${invalidRedirectTo}&searchParam=test`,
          invalidRedirectTo,
        );
        expect(uriRedirect.url).toBe('/payments?searchParam=test');
      });
      it('returns isExternal: false', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?redirectTo=${invalidRedirectTo}`,
          invalidRedirectTo,
        );
        expect(uriRedirect.isExternal).toBe(false);
      });
    });

    describe('with a valid redirectTo param', () => {
      const validRedirectTo = validMissionLaneUrls[0];
      it('returns the redirectTo value as the url', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?redirectTo=${validRedirectTo}`,
          validRedirectTo,
        );
        expect(uriRedirect.url).toBe(validRedirectTo);
      });
      it('returns the redirectTo value as the url when other params are defined', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?loginIntention=TEST&redirectTo=${validRedirectTo}&searchParam=test`,
          validRedirectTo,
        );
        expect(uriRedirect.url).toBe(validRedirectTo);
      });
      it('returns isExternal: true', () => {
        const uriRedirect = getOriginalUriRedirect(
          `/payments?redirectTo=${validRedirectTo}`,
          validRedirectTo,
        );
        expect(uriRedirect.isExternal).toBe(true);
      });
    });
  });
});
