/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: DefaultDashboardQuery
// ====================================================

export interface DefaultDashboardQuery_account_upcomingPayments {
  __typename: "Payment";
  id: string;
}

export interface DefaultDashboardQuery_account {
  __typename: "Account";
  id: string;
  upcomingPayments: DefaultDashboardQuery_account_upcomingPayments[];
}

export interface DefaultDashboardQuery {
  account: DefaultDashboardQuery_account | null;
}

export interface DefaultDashboardQueryVariables {
  accountId: string;
}
