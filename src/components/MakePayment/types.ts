import { PaymentType } from 'graphql/globalTypes';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';

export enum PaymentDateId {
  immediately = 'immediately',
  earliest = 'earliest',
  scheduledDate = 'scheduledDate',
}

export interface PaymentValue<T = number> {
  value: T;
  display: string;
}

export type MakePaymentPaymentType = `${PaymentType}` | null;
export type MakePaymentPaymentDateId = `${PaymentDateId}` | null;

export interface MakePaymentStepData {
  amountHelperText: string;
  cardName?: string | null;
  last4?: string | null;
  amount: number;
  amountId: MakePaymentPaymentType;
  customPaymentDate: string | null;
  fundingAccount: FundingAccounts_fundingAccounts | null;
  paymentDateId: MakePaymentPaymentDateId;
  paymentDate: string | null;
  reference?: string | null;
}

export interface MakePaymentLocationState {
  data: MakePaymentStepData;
  nextStep: (data: MakePaymentStepData) => void;
  previousStep: (data: MakePaymentStepData) => void;
}

export interface MakePaymentLinkState {
  text: string;
  referrer: string;
  prevState: MakePaymentLocationState;
}
