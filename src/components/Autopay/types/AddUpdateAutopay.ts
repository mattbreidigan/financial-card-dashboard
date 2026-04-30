/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PaymentType, ActivityState, ActivityType, FundingAccountValidationMethod } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: AddUpdateAutopay
// ====================================================

export interface AddUpdateAutopay_account_autopay_fundingAccount {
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

export interface AddUpdateAutopay_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  nextPaymentDate: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  fundingAccount: AddUpdateAutopay_account_autopay_fundingAccount;
}

export interface AddUpdateAutopay_account_paymentInfo {
  __typename: "PaymentInfo";
  /**
   * Minimum due amount that includes past due amounts
   */
  minimumDue: number;
  /**
   * Calculated future date based on the most recent Billing Day, should never be in the past but can be the current date
   */
  nextStatementCloseDate: string;
  /**
   * The Due Date displayed to Card Holders on their Statements
   */
  printDueDate: string | null;
}

export interface AddUpdateAutopay_account_upcomingPayments_fundingAccount {
  __typename: "FundingAccount";
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
}

export interface AddUpdateAutopay_account_upcomingPayments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: AddUpdateAutopay_account_upcomingPayments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface AddUpdateAutopay_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
}

export interface AddUpdateAutopay_account {
  __typename: "Account";
  id: string;
  autopay: AddUpdateAutopay_account_autopay[];
  autopayStartDateRange: number[];
  paymentInfo: AddUpdateAutopay_account_paymentInfo;
  upcomingPayments: AddUpdateAutopay_account_upcomingPayments[];
  cardDetails: AddUpdateAutopay_account_cardDetails;
}

export interface AddUpdateAutopay_fundingAccounts_balances {
  __typename: "Balance";
  /**
   * Balance of funding account in cents
   */
  balance: Orchestrator.Long | null;
}

export interface AddUpdateAutopay_fundingAccounts {
  __typename: "FundingAccount";
  /**
   * Balances provided by third-parties (e.g. Plaid)
   */
  balances: AddUpdateAutopay_fundingAccounts_balances[] | null;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * True if the status of the funding account is DEFAULT.
   */
  isDefault: boolean;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
  validationMethod: FundingAccountValidationMethod | null;
  /**
   * Routing number of the ML funding account.
   */
  routingNumber: string;
}

export interface AddUpdateAutopay {
  account: AddUpdateAutopay_account | null;
  fundingAccounts: AddUpdateAutopay_fundingAccounts[] | null;
}

export interface AddUpdateAutopayVariables {
  accountId: string;
}
