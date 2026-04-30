/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AccountRoutesQuery
// ====================================================

export interface AccountRoutesQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  /**
   * Flag indication whether account can make payment with debit
   */
  isDebitEligible: boolean;
}

export interface AccountRoutesQuery_account_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Total outstanding balance including pending debits and credits
   */
  currentBalance: number;
}

export interface AccountRoutesQuery_account {
  __typename: "Account";
  id: string;
  statuses: AccountRoutesQuery_account_statuses;
  balanceInfo: AccountRoutesQuery_account_balanceInfo;
}

export interface AccountRoutesQuery {
  account: AccountRoutesQuery_account | null;
}

export interface AccountRoutesQueryVariables {
  accountId: string;
}
