/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PaymentType, PastDueStatus } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: MakePaymentQuery
// ====================================================

export interface MakePaymentQuery_customer {
  __typename: "Customer";
  id: string;
}

export interface MakePaymentQuery_account_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
  /**
   * The Due Date displayed to Card Holders on their Statements
   */
  printDueDate: string | null;
  /**
   * Calculated future date based on the most recent Billing Day, should never be in the past but can be the current date
   */
  nextStatementCloseDate: string;
}

export interface MakePaymentQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * The Card's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
}

export interface MakePaymentQuery_account_autopay_fundingAccount {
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
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * True if the status of the funding account is DEFAULT.
   */
  isDefault: boolean;
}

export interface MakePaymentQuery_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  nextPaymentDate: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  fundingAccount: MakePaymentQuery_account_autopay_fundingAccount;
}

export interface MakePaymentQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether account is past due
   */
  isPastDue: boolean;
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  pastDueStatus: PastDueStatus | null;
}

export interface MakePaymentQuery_account {
  __typename: "Account";
  id: string;
  paymentInfo: MakePaymentQuery_account_paymentInfo;
  cardDetails: MakePaymentQuery_account_cardDetails;
  autopay: MakePaymentQuery_account_autopay[];
  statuses: MakePaymentQuery_account_statuses;
}

export interface MakePaymentQuery {
  customer: MakePaymentQuery_customer | null;
  account: MakePaymentQuery_account | null;
}

export interface MakePaymentQueryVariables {
  accountId: string;
}
