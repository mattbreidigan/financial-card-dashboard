/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: PaymentHistoryModalQuery
// ====================================================

export interface PaymentHistoryModalQuery_account_payments_fundingAccount {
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

export interface PaymentHistoryModalQuery_account_payments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: PaymentHistoryModalQuery_account_payments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface PaymentHistoryModalQuery_account {
  __typename: "Account";
  id: string;
  payments: PaymentHistoryModalQuery_account_payments[];
}

export interface PaymentHistoryModalQuery {
  account: PaymentHistoryModalQuery_account | null;
}

export interface PaymentHistoryModalQueryVariables {
  accountId: string;
  fromDate: string;
  toDate: string;
}
