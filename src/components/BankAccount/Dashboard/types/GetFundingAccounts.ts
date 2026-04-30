/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetFundingAccounts
// ====================================================

export interface GetFundingAccounts_fundingAccounts {
  __typename: "FamFundingAccount";
  /**
   * The name of the bank associated with this funding account
   */
  bankName: string;
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * True if the status of the funding account is DEFAULT
   */
  isDefault: boolean;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
}

export interface GetFundingAccounts {
  fundingAccounts: GetFundingAccounts_fundingAccounts[] | null;
}
