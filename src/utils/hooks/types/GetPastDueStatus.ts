/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PastDueStatus } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: GetPastDueStatus
// ====================================================

export interface GetPastDueStatus_account_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * The Due Date displayed to Card Holders on their Statements
   */
  printDueDate: string | null;
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
  /**
   * Calculated future date based on the most recent Billing Day, should never be in the past but can be the current date
   */
  nextStatementCloseDate: string;
}

export interface GetPastDueStatus_account_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Total outstanding balance including pending debits and credits
   */
  currentBalance: number;
  /**
   * Indicates how much of the balance is currently past due.
   */
  pastDueBalance: number;
}

export interface GetPastDueStatus_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  /**
   * Flag indication whether account can make payment with debit
   */
  isDebitEligible: boolean;
  pastDueStatus: PastDueStatus | null;
  /**
   * Flag indicating whether the account owner is deceased
   */
  isDeceased: boolean;
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Flag indicating whether account is past due
   */
  isPastDue: boolean;
  /**
   * Flag indicating if customer is settled (either paid in full or account has been closed with no payment plan)
   */
  isSettled: boolean;
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
  /**
   * Flag indicating whether the account is currently considered delinquent
   */
  isDelinquent: boolean;
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
}

export interface GetPastDueStatus_account {
  __typename: "Account";
  id: string;
  paymentPlanUrl: string;
  paymentInfo: GetPastDueStatus_account_paymentInfo;
  balanceInfo: GetPastDueStatus_account_balanceInfo;
  statuses: GetPastDueStatus_account_statuses;
}

export interface GetPastDueStatus {
  account: GetPastDueStatus_account | null;
}

export interface GetPastDueStatusVariables {
  accountId: string;
}
