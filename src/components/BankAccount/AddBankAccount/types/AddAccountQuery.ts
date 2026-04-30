/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AddAccountQuery
// ====================================================

export interface AddAccountQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface AddAccountQuery_account {
  __typename: "Account";
  id: string;
  statuses: AddAccountQuery_account_statuses;
}

export interface AddAccountQuery {
  account: AddAccountQuery_account | null;
}

export interface AddAccountQueryVariables {
  accountId: string;
}
