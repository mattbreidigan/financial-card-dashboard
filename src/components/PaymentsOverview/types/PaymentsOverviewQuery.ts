/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PaymentType, ActivityState, ActivityType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: PaymentsOverviewQuery
// ====================================================

export interface PaymentsOverviewQuery_account_autopay_fundingAccount {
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

export interface PaymentsOverviewQuery_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  nextPaymentDate: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  fundingAccount: PaymentsOverviewQuery_account_autopay_fundingAccount;
}

export interface PaymentsOverviewQuery_account_upcomingPayments_fundingAccount {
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

export interface PaymentsOverviewQuery_account_upcomingPayments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: PaymentsOverviewQuery_account_upcomingPayments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface PaymentsOverviewQuery_account_payments_fundingAccount {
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

export interface PaymentsOverviewQuery_account_payments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: PaymentsOverviewQuery_account_payments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface PaymentsOverviewQuery_account_statuses {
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
}

export interface PaymentsOverviewQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
}

export interface PaymentsOverviewQuery_account {
  __typename: "Account";
  id: string;
  autopay: PaymentsOverviewQuery_account_autopay[];
  upcomingPayments: PaymentsOverviewQuery_account_upcomingPayments[];
  payments: PaymentsOverviewQuery_account_payments[];
  statuses: PaymentsOverviewQuery_account_statuses;
  cardDetails: PaymentsOverviewQuery_account_cardDetails;
}

export interface PaymentsOverviewQuery {
  account: PaymentsOverviewQuery_account | null;
}

export interface PaymentsOverviewQueryVariables {
  accountId: string;
  fromDate: string;
  toDate: string;
}
