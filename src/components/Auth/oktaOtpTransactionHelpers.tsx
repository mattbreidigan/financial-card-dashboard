import { AuthnTransaction } from '@okta/okta-auth-js';

/** Verify the Okta OTP security code */
export const otpVerify = async (
  authTransaction: AuthnTransaction,
  passCode: string,
): Promise<AuthnTransaction> => {
  if (!authTransaction.verify) {
    throw new Error('otpVerify transaction is undefined');
  }
  return await authTransaction.verify({
    passCode,
  });
};

/** Resend the Okta OTP security code */
export const otpResend = async (
  authTransaction: AuthnTransaction,
): Promise<AuthnTransaction> => {
  if (!authTransaction?.resend) {
    throw new Error('otpResend resend function is undefined');
  }
  const factorType = authTransaction.factor?.factorType;
  return await authTransaction.resend(factorType);
};
