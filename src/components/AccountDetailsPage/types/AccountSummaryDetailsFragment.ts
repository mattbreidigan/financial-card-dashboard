/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: AccountSummaryDetailsFragment
// ====================================================

export interface AccountSummaryDetailsFragment_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Indicates the amount of credit currently available on the account.
   */
  availableCredit: number;
  /**
   * Corresponding FIS field is described as:
   * 'The account’s total outstanding balance as of the last posting date for all plan balance segments defined as purchase, cash or special.'
   */
  currentBalance: number;
  /**
   * The legacy API derives this using the following formula:
   * 'pendingBalance = getCreditLimit() - getAvailableCredit() - getCurrentBalance()'
   * Returns 0 if the value computed above is <0.
   */
  pendingBalance: number;
  /**
   * Indicates the current statement balance of a specified account.
   */
  statementBalance: number;
}

export interface AccountSummaryDetailsFragment_paymentInfo {
  __typename: "PaymentInfo";
  lastPaymentDate: string | null;
  lastPaymentAmount: number | null;
  /**
   * The most recent date on which the account cycled. An account that has not cycled will not have one
   */
  lastStatementCloseDate: string | null;
  /**
   * Calculated future date based on the most recent Billing Day, should never be in the past but can be the current date
   */
  nextStatementCloseDate: string;
}

export interface AccountSummaryDetailsFragment_pricingDetails {
  __typename: "Pricing";
  creditLimit: number;
}

export interface AccountSummaryDetailsFragment {
  __typename: "Account";
  balanceInfo: AccountSummaryDetailsFragment_balanceInfo;
  paymentInfo: AccountSummaryDetailsFragment_paymentInfo;
  pricingDetails: AccountSummaryDetailsFragment_pricingDetails;
}
