import { LDClient } from 'launchdarkly-js-client-sdk';
import { BugsnagClient } from 'components/General/Bugsnag';
import { LD_CONSTANTS } from '../types/LaunchDarkly';

type LDCustomer = {
  id: string;
  contactInfo: {
    email: string | null;
  };
};

export async function identifyLDUser(
  ldClient: LDClient | undefined,
  customer: LDCustomer,
) {
  try {
    ldClient?.waitForInitialization();
    if (ldClient === undefined) {
      BugsnagClient.notify(
        `LaunchDarkly initialized an undefined Client in identifyLDUser`,
      );
    } else {
      const user = ldClient.getContext();
      if (user.key === LD_CONSTANTS.preAuthUserKey) {
        ldClient.identify({
          key: customer.id,
          email: customer.contactInfo.email || 'Customer email is not defined',
        });
      }
    }
  } catch (error) {
    BugsnagClient.notify(`LaunchDarkly Error in identifyLDUser: ${error}`);
  }
}
