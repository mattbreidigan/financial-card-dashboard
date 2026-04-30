/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ActivationQuery
// ====================================================

export interface ActivationQuery_account_activationEligibility {
  __typename: "ActivationEligibility";
  /**
   * Whether or not an account's card is eligible for activation
   */
  eligible: boolean;
}

export interface ActivationQuery_account {
  __typename: "Account";
  id: string;
  activationEligibility: ActivationQuery_account_activationEligibility;
}

export interface ActivationQuery {
  account: ActivationQuery_account | null;
}

export interface ActivationQueryVariables {
  accountId: string;
}
