export type OTPFactor = 'sms' | 'call';

// https://developer.okta.com/docs/reference/error-codes/
type errorSummary =
  | 'Authentication failed'
  | 'Invalid token provided'
  | 'Invalid session'
  | 'An SMS message was recently sent. Please wait 30 seconds before trying again.'
  | 'Invalid Passcode/Answer'
  | 'User Locked'
  | 'The password does not meet the complexity requirements of the current password policy';

export const oktaErrorCodes = [
  'E0000004',
  'E0000011',
  'E0000005',
  'E0000109',
  'E0000068',
  'E0000069',
  'E0000080',
];

type errorCode = typeof oktaErrorCodes[number];

type errorCausesErrorSummary = {
  errorSummary: 'Password cannot be your current password';
}[];

export type OktaResponseError = {
  message: string;
  name: 'AuthApiError';
  errorSummary: errorSummary;
  errorCode: errorCode;
  errorCauses: errorCausesErrorSummary;
};

export function isOktaError(e: unknown): e is OktaResponseError {
  return (e as OktaResponseError).name === 'AuthApiError';
}
