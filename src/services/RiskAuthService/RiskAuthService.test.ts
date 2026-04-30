import { setTmxBaseSessionId, setTmxSessionId } from './RiskAuthService'; // private functions
import { RiskAuthService } from './RiskAuthService';

describe('RiskService.profileUser', () => {
  const setNewTmxSessionIds = (): void => {
    setTmxBaseSessionId();
    setTmxSessionId();
  };

  beforeEach(() => {
    sessionStorage.clear();
    localStorage.clear();
  });

  test('setTmxBaseSessionId', () => {
    setTmxBaseSessionId();
    const tmxBaseSessionId = localStorage.getItem('tmx-base-session-id');
    expect(tmxBaseSessionId).not.toBeNull();
  });

  test('setTmxSessionId without setTmxBaseSessionId', () => {
    setTmxSessionId();
    const tmxSessionId = sessionStorage.getItem('tmx-session-id');
    expect(tmxSessionId).toBeNull();
  });

  test('setNewTmxSessionId with setTmxBaseSessionId', () => {
    setNewTmxSessionIds();
    const tmxSessionId = sessionStorage.getItem('tmx-session-id');
    expect(tmxSessionId).toBeTruthy();
  });

  test('profileUser calls threatmetrix.profile with new tmx-session-id', () => {
    // no session Ids exist
    const tmxSessionIdBeforeSetNewTmxSessionId =
      sessionStorage.getItem('tmx-session-id');
    const tmxBaseSessionIdBeforeSetNewTmxSessionId = sessionStorage.getItem(
      'tmx-base-session-id',
    );
    expect(tmxSessionIdBeforeSetNewTmxSessionId).toBeFalsy();
    expect(tmxBaseSessionIdBeforeSetNewTmxSessionId).toBeFalsy();

    // set session ids
    RiskAuthService.profileUser();
    const tmxSessionId = sessionStorage.getItem('tmx-session-id');
    expect(tmxSessionId).toBeTruthy();

    expect(window['threatmetrix'].profile).toBeCalled();
  });

  test('profileUser does not call threatmetrix.profile with existing tmx-session-id', () => {
    // already existing sessionIds
    setNewTmxSessionIds();
    const existingTmxSessionId = sessionStorage.getItem('tmx-session-id');
    const existingTmxBaseSessionId = localStorage.getItem(
      'tmx-base-session-id',
    );
    expect(existingTmxSessionId).toBeTruthy();
    expect(existingTmxBaseSessionId).toBeTruthy();

    RiskAuthService.profileUser();
    const tmxSessionId = sessionStorage.getItem('tmx-session-id');

    // sessionId should be the same since we already called profile
    expect(existingTmxSessionId).toBe(tmxSessionId);
    expect(tmxSessionId).toBeTruthy();

    expect(window['threatmetrix'].profile).not.toBeCalled();
  });
});
