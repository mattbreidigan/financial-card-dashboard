/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: PaymentKardQuery
// ====================================================

export interface PaymentKardQuery_account_upcomingPayments {
  __typename: "Payment";
  id: string;
}

export interface PaymentKardQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
  /**
   * Flag indicating whether the account is currently considered delinquent
   */
  isDelinquent: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  /**
   * Flag indication whether account can make payment with debit
   */
  isDebitEligible: boolean;
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Flag indicating whether account is past due
   */
  isPastDue: boolean;
}

export interface PaymentKardQuery_account_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
  /**
   * The Due Date displayed to Card Holders on their Statements
   */
  printDueDate: string | null;
}

export interface PaymentKardQuery_account_balanceInfo {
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

export interface PaymentKardQuery_account_autopay {
  __typename: "Autopay";
  id: string;
}

export interface PaymentKardQuery_account {
  __typename: "Account";
  id: string;
  upcomingPayments: PaymentKardQuery_account_upcomingPayments[];
  paymentPlanUrl: string;
  statuses: PaymentKardQuery_account_statuses;
  paymentInfo: PaymentKardQuery_account_paymentInfo;
  balanceInfo: PaymentKardQuery_account_balanceInfo;
  autopay: PaymentKardQuery_account_autopay[];
}

export interface PaymentKardQuery {
  account: PaymentKardQuery_account | null;
}

export interface PaymentKardQueryVariables {
  accountId: string;
}
