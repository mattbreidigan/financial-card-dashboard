/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: PaymentKardHeaderLeadNormalFragment
// ====================================================

export interface PaymentKardHeaderLeadNormalFragment_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether account is past due
   */
  isPastDue: boolean;
}

export interface PaymentKardHeaderLeadNormalFragment_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
  /**
   * The Due Date displayed to Card Holders on their Statements
   */
  printDueDate: string | null;
}

export interface PaymentKardHeaderLeadNormalFragment_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * The last Statement Balance minus the posted payments since the last cycle date [Calculated Field]
   */
  remainingStatementBalance: number;
  /**
   * Indicates the current statement balance of a specified account.
   */
  statementBalance: number;
}

export interface PaymentKardHeaderLeadNormalFragment {
  __typename: "Account";
  statuses: PaymentKardHeaderLeadNormalFragment_statuses;
  paymentInfo: PaymentKardHeaderLeadNormalFragment_paymentInfo;
  balanceInfo: PaymentKardHeaderLeadNormalFragment_balanceInfo;
}
