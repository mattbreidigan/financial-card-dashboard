/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetAccountBreadcrumbsQuery
// ====================================================

export interface GetAccountBreadcrumbsQuery_customer_accounts {
  __typename: "SimpleAccount";
  id: string;
}

export interface GetAccountBreadcrumbsQuery_customer {
  __typename: "Customer";
  accounts: GetAccountBreadcrumbsQuery_customer_accounts[];
}

export interface GetAccountBreadcrumbsQuery_accountDetails {
  __typename: "AccountDetails";
  id: string;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
  cardLast4: string | null;
}

export interface GetAccountBreadcrumbsQuery {
  customer: GetAccountBreadcrumbsQuery_customer | null;
  accountDetails: GetAccountBreadcrumbsQuery_accountDetails | null;
}

export interface GetAccountBreadcrumbsQueryVariables {
  accountId: string;
}
