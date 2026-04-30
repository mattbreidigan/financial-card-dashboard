export type ThreatMetrixClient = {
  profile: (
    profileDomainId: string | undefined,
    orgId: string | undefined,
    sessionId: string,
  ) => void;
};

export type OtpFactorType = 'sms' | 'call' | 'email';

export type MultifactorAuthenticationState =
  | 'MFA_NOT_REQUIRED'
  | 'MFA_COMPLETED'
  | 'MFA_REQUIRED'
  | 'MFA_CHALLENGE'
  | 'SUCCESS'
  | 'LOCKED_OUT';

export interface OtpFactor {
  id: string;
  factorType: OtpFactorType;
  phoneNumberLastFour: string | null;
}

export interface EvaluateResponse {
  success: boolean;
  multifactorAuthenticationState: MultifactorAuthenticationState;
  factors: OtpFactor[] | null;
}

export interface OtpResponse {
  success: boolean;
  error?: string;
}

export type OtpFactorsResponse =
  | {
      success: false;
      error: string;
    }
  | {
      success: true;
      factors: OtpFactor[];
    };
export interface IRiskAuthService {
  profileUser: () => string | null;
  evaluateSession: (
    threatMetrixSessionId: string | null,
    intention?: string | null,
    sessionId?: string,
  ) => Promise<EvaluateResponse>;
  otpRequest: (
    sessionId: string,
    factor: OtpFactor,
    intention?: string | null,
  ) => Promise<OtpResponse>;
  otpEnter: (
    sessionId: string,
    factorId: string,
    passCode: string,
    intention?: string | null,
  ) => Promise<OtpResponse>;
  otpFactors(): Promise<OtpFactorsResponse>;
}
