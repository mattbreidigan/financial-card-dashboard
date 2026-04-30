/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AddAccountConfirmationQuery
// ====================================================

export interface AddAccountConfirmationQuery_fundingAccounts {
  __typename: "FundingAccount";
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
  /**
   * Account creation date.
   */
  createdDate: string;
  /**
   * The name of the bank associated with this funding account
   */
  bankName: string;
}

export interface AddAccountConfirmationQuery {
  fundingAccounts: AddAccountConfirmationQuery_fundingAccounts[] | null;
}
