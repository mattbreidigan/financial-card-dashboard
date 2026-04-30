/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetCashAdvanceInfo
// ====================================================

export interface GetCashAdvanceInfo_account_pricingDetails {
  __typename: "Pricing";
  cashAdvanceFeeExempt: boolean;
  cashAdvanceApr: number;
}

export interface GetCashAdvanceInfo_account {
  __typename: "Account";
  pricingDetails: GetCashAdvanceInfo_account_pricingDetails;
}

export interface GetCashAdvanceInfo {
  account: GetCashAdvanceInfo_account | null;
}

export interface GetCashAdvanceInfoVariables {
  accountId: string;
}
