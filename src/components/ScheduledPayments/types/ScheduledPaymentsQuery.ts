/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType, PaymentType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: ScheduledPaymentsQuery
// ====================================================

export interface ScheduledPaymentsQuery_account_upcomingPayments_fundingAccount {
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

export interface ScheduledPaymentsQuery_account_upcomingPayments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: ScheduledPaymentsQuery_account_upcomingPayments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface ScheduledPaymentsQuery_account_autopay_fundingAccount {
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

export interface ScheduledPaymentsQuery_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  nextPaymentDate: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  fundingAccount: ScheduledPaymentsQuery_account_autopay_fundingAccount;
}

export interface ScheduledPaymentsQuery_account {
  __typename: "Account";
  id: string;
  upcomingPayments: ScheduledPaymentsQuery_account_upcomingPayments[];
  autopay: ScheduledPaymentsQuery_account_autopay[];
}

export interface ScheduledPaymentsQuery {
  account: ScheduledPaymentsQuery_account | null;
}

export interface ScheduledPaymentsQueryVariables {
  accountId: string;
}
