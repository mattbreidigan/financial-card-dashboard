/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CustomerRoutesQuery
// ====================================================

export interface CustomerRoutesQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
}

export interface CustomerRoutesQuery_customer_accounts {
  __typename: "SimpleAccount";
  id: string;
}

export interface CustomerRoutesQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: CustomerRoutesQuery_customer_contactInfo;
  accounts: CustomerRoutesQuery_customer_accounts[];
}

export interface CustomerRoutesQuery {
  customer: CustomerRoutesQuery_customer | null;
}
