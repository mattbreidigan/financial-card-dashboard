/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from './../../../graphql/globalTypes';

// ====================================================
// GraphQL query operation: UpcomingPaymentsQuery
// ====================================================

export interface UpcomingPaymentsQuery_account_upcomingPayments_fundingAccount {
  __typename: 'FundingAccount';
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

export interface UpcomingPaymentsQuery_account_upcomingPayments {
  __typename: 'Payment';
  amount: Orchestrator.Long;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: UpcomingPaymentsQuery_account_upcomingPayments_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface UpcomingPaymentsQuery_account {
  __typename: 'Account';
  id: string;
  upcomingPayments: UpcomingPaymentsQuery_account_upcomingPayments[];
}

export interface UpcomingPaymentsQuery {
  account: UpcomingPaymentsQuery_account | null;
}

export interface UpcomingPaymentsQueryVariables {
  accountId: string;
}
