/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: CancelPaymentQuery
// ====================================================

export interface CancelPaymentQuery_account_upcomingPayments_fundingAccount {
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

export interface CancelPaymentQuery_account_upcomingPayments {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: CancelPaymentQuery_account_upcomingPayments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface CancelPaymentQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
}

export interface CancelPaymentQuery_account {
  __typename: "Account";
  id: string;
  upcomingPayments: CancelPaymentQuery_account_upcomingPayments[];
  cardDetails: CancelPaymentQuery_account_cardDetails;
}

export interface CancelPaymentQuery {
  account: CancelPaymentQuery_account | null;
}

export interface CancelPaymentQueryVariables {
  accountId: string;
}
