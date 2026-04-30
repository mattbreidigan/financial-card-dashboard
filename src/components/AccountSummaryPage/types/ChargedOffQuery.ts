/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ChargedOffQuery
// ====================================================

export interface ChargedOffQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface ChargedOffQuery_account {
  __typename: "Account";
  id: string;
  statuses: ChargedOffQuery_account_statuses;
}

export interface ChargedOffQuery {
  account: ChargedOffQuery_account | null;
}

export interface ChargedOffQueryVariables {
  accountId: string;
}
