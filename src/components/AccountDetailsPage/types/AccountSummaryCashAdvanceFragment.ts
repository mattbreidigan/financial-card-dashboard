/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: AccountSummaryCashAdvanceFragment
// ====================================================

export interface AccountSummaryCashAdvanceFragment_statuses {
  __typename: "AccountStatuses";
  /**
   * Determines if the pin of an account can be modified
   */
  canModifyPin: boolean;
}

export interface AccountSummaryCashAdvanceFragment_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Source path: 'cash.available.amount.value'
   */
  cashAdvanceAvailableCreditLimit: number;
}

export interface AccountSummaryCashAdvanceFragment_pricingDetails {
  __typename: "Pricing";
  cashAdvanceCreditLimit: number | null;
  cashAdvanceFeeExempt: boolean;
  cashAdvanceApr: number;
}

export interface AccountSummaryCashAdvanceFragment {
  __typename: "Account";
  statuses: AccountSummaryCashAdvanceFragment_statuses;
  balanceInfo: AccountSummaryCashAdvanceFragment_balanceInfo;
  pricingDetails: AccountSummaryCashAdvanceFragment_pricingDetails;
}
