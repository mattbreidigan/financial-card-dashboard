/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CustomerAccountsQuery
// ====================================================

export interface CustomerAccountsQuery_customer_accounts {
  __typename: "SimpleAccount";
  id: string;
}

export interface CustomerAccountsQuery_customer {
  __typename: "Customer";
  accounts: CustomerAccountsQuery_customer_accounts[];
}

export interface CustomerAccountsQuery {
  customer: CustomerAccountsQuery_customer | null;
}
