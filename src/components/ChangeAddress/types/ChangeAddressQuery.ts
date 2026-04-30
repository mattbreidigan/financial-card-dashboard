/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ChangeAddressQuery
// ====================================================

export interface ChangeAddressQuery_account_addressChangeEligibility {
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

export interface ChangeAddressQuery_account {
  __typename: "Account";
  id: string;
  addressChangeEligibility: ChangeAddressQuery_account_addressChangeEligibility;
}

export interface ChangeAddressQuery {
  account: ChangeAddressQuery_account | null;
}

export interface ChangeAddressQueryVariables {
  accountId: string;
}
