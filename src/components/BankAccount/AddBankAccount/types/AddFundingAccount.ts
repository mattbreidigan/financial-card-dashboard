/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: AddFundingAccount
// ====================================================

export interface AddFundingAccount_addFundingAccount {
  __typename: "FundingAccount";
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

export interface AddFundingAccount {
  addFundingAccount: AddFundingAccount_addFundingAccount | null;
}

export interface AddFundingAccountVariables {
  accountNumber: string;
  routingNumber: string;
}
