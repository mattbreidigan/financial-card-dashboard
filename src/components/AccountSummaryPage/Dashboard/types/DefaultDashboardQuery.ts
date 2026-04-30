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

export interface DefaultDashboardQuery_accountDetails_securedCardInfo_currentAmount {
  __typename: "Amount";
  value: number;
}

export interface DefaultDashboardQuery_accountDetails_securedCardInfo {
  __typename: "SecuredCardInfo";
  currentAmount: DefaultDashboardQuery_accountDetails_securedCardInfo_currentAmount | null;
}

export interface DefaultDashboardQuery_accountDetails {
  __typename: "AccountDetails";
  id: string;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
  cardLast4: string | null;
  securedCardInfo: DefaultDashboardQuery_accountDetails_securedCardInfo | null;
}

export interface DefaultDashboardQuery {
  account: DefaultDashboardQuery_account | null;
  accountDetails: DefaultDashboardQuery_accountDetails | null;
}

export interface DefaultDashboardQueryVariables {
  accountId: string;
}
