/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: DefaultDashboardQueryV2
// ====================================================

export interface DefaultDashboardQueryV2_account_upcomingPayments {
  __typename: "Payment";
  id: string;
}

export interface DefaultDashboardQueryV2_account {
  __typename: "Account";
  id: string;
  upcomingPayments: DefaultDashboardQueryV2_account_upcomingPayments[];
}

export interface DefaultDashboardQueryV2_accountDetails_securedCardInfo_currentAmount {
  __typename: "Amount";
  value: number;
}

export interface DefaultDashboardQueryV2_accountDetails_securedCardInfo {
  __typename: "SecuredCardInfo";
  currentAmount: DefaultDashboardQueryV2_accountDetails_securedCardInfo_currentAmount | null;
}

export interface DefaultDashboardQueryV2_accountDetails {
  __typename: "AccountDetails";
  id: string;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
  cardLast4: string | null;
  securedCardInfo: DefaultDashboardQueryV2_accountDetails_securedCardInfo | null;
}

export interface DefaultDashboardQueryV2 {
  account: DefaultDashboardQueryV2_account | null;
  accountDetails: DefaultDashboardQueryV2_accountDetails | null;
}

export interface DefaultDashboardQueryV2Variables {
  accountId: string;
}
