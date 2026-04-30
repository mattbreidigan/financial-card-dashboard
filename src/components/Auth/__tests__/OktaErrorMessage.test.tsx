import {
  notifyOktaAuthError,
  oktaErrorsToIgnoreInBugsnag,
} from '../OktaErrorMessage';
import { OktaResponseError } from '../types';
import notifyBugsnag from '../../../utils/notifyBugsnag/notifyBugsnag';
import { oktaErrorCodes } from '../../../components/Auth/types';

jest.mock('../../../utils/notifyBugsnag/notifyBugsnag.tsx');

describe('<OktaErrorMessage />', () => {
  test.each(oktaErrorsToIgnoreInBugsnag)(
    'should not call Bugsnag for ignored Okta error %s',
    (errorCode: string) => {
      notifyOktaAuthError({
        errorCode,
      } as OktaResponseError);

      expect(notifyBugsnag).not.toHaveBeenCalled();
    },
  );

  const unignoredOktaErrors = oktaErrorCodes.filter(
    (c) => !oktaErrorsToIgnoreInBugsnag.includes(c),
  );

  test.each(unignoredOktaErrors)(
    'should call Bugsnag for Okta error %s',
    (errorCode: string) => {
      notifyOktaAuthError({
        errorCode,
      } as OktaResponseError);

      expect(notifyBugsnag).toHaveBeenCalled();
      expect(notifyBugsnag).toHaveBeenCalledTimes(1);
    },
  );
});
