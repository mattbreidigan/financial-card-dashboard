/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AccountInformation
// ====================================================

export interface AccountInformation_accountInformation {
  __typename: "AccountInformation";
  /**
   * Amount available to use for purchases
   */
  availableCredit: number;
  /**
   * Total account balance, including pending transactions
   */
  currentBalance: number;
}

export interface AccountInformation {
  accountInformation: AccountInformation_accountInformation | null;
}

export interface AccountInformationVariables {
  accountId: string;
}
