/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: getSecurityDepositQuery
// ====================================================

export interface getSecurityDepositQuery_account_securityDeposit {
  __typename: "SecurityDeposit";
  currentAmount: number | null;
}

export interface getSecurityDepositQuery_account {
  __typename: "Account";
  id: string;
  securityDeposit: getSecurityDepositQuery_account_securityDeposit | null;
}

export interface getSecurityDepositQuery {
  account: getSecurityDepositQuery_account | null;
}

export interface getSecurityDepositQueryVariables {
  accountId: string;
}
