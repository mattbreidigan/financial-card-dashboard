/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: PaymentKardHeaderLeadWarningFragment
// ====================================================

export interface PaymentKardHeaderLeadWarningFragment_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is currently considered delinquent
   */
  isDelinquent: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
}

export interface PaymentKardHeaderLeadWarningFragment_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
}

export interface PaymentKardHeaderLeadWarningFragment {
  __typename: "Account";
  statuses: PaymentKardHeaderLeadWarningFragment_statuses;
  paymentInfo: PaymentKardHeaderLeadWarningFragment_paymentInfo;
}
