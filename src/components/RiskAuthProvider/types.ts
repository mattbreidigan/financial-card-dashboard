import { OtpFactor, OtpResponse } from 'services/RiskAuthService';

export enum RiskAuthScreen {
  LOGIN = 'LOGIN',
  MFA_REQUEST = 'MFA_REQUEST',
  MFA_ENTER = 'MFA_ENTER',
}

export interface IRiskAuthContext {
  isAuthenticated: boolean;
  factors: OtpFactor[];
  selectedFactor?: OtpFactor;
  error?: Error;
  otpRequest: (factor: OtpFactor, intention?: string) => Promise<OtpResponse>;
  otpEnter: (
    factorId: string,
    passCode: string,
    intention?: string,
  ) => Promise<OtpResponse>;
  otpResend: (intention?: string) => Promise<OtpResponse>;
  otpCancel: () => void;
  threatMetrixSessionId: string | null;
}

export type SessionMetadata = Record<string, string | null>;
