/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: BalanceInfoQuery
// ====================================================

export interface BalanceInfoQuery_account_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Total outstanding balance including pending debits and credits
   */
  currentBalance: number;
  /**
   * The last Statement Balance minus the posted payments since the last cycle date [Calculated Field]
   */
  remainingStatementBalance: number;
  /**
   * Indicates the current statement balance of a specified account.
   */
  statementBalance: number;
}

export interface BalanceInfoQuery_account {
  __typename: "Account";
  id: string;
  balanceInfo: BalanceInfoQuery_account_balanceInfo;
}

export interface BalanceInfoQuery {
  account: BalanceInfoQuery_account | null;
}

export interface BalanceInfoQueryVariables {
  accountId: string;
}
