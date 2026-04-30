/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: AccountSummaryCardTermsFragment
// ====================================================

export interface AccountSummaryCardTermsFragment_pricingDetails {
  __typename: "Pricing";
  annualFee: number;
  isRewardsCard: boolean;
  purchaseApr: number;
  rewardsRate: number | null;
}

export interface AccountSummaryCardTermsFragment {
  __typename: "Account";
  pricingDetails: AccountSummaryCardTermsFragment_pricingDetails;
}
