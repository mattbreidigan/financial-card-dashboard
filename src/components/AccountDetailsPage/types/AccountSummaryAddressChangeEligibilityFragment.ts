/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: AccountSummaryAddressChangeEligibilityFragment
// ====================================================

export interface AccountSummaryAddressChangeEligibilityFragment_addressChangeEligibility {
  __typename: "AddressChangeEligibility";
  /**
   * Indicates if the account is in a state to be able to change address
   */
  isEligible: boolean;
  /**
   * Indicates if MFA is required to change address
   */
  mfaRequired: boolean;
}

export interface AccountSummaryAddressChangeEligibilityFragment {
  __typename: "Account";
  addressChangeEligibility: AccountSummaryAddressChangeEligibilityFragment_addressChangeEligibility;
}
