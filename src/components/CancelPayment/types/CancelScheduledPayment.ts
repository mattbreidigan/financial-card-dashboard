/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: CancelScheduledPayment
// ====================================================

export interface CancelScheduledPayment_cancelScheduledPayment_fundingAccount {
  __typename: "FundingAccount";
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
}

export interface CancelScheduledPayment_cancelScheduledPayment {
  __typename: "ScheduledPayment";
  amount: number;
  id: string;
  fundingAccount: CancelScheduledPayment_cancelScheduledPayment_fundingAccount;
  nextPaymentDate: string | null;
}

export interface CancelScheduledPayment {
  /**
   * Cancels a one-time scheduled payment.
   */
  cancelScheduledPayment: CancelScheduledPayment_cancelScheduledPayment;
}

export interface CancelScheduledPaymentVariables {
  scheduleId: string;
}
