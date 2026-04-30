/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: MenuCustomerQuery
// ====================================================

export interface MenuCustomerQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * First Name of the Customer
   */
  firstName: string;
}

export interface MenuCustomerQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: MenuCustomerQuery_customer_contactInfo;
}

export interface MenuCustomerQuery {
  customer: MenuCustomerQuery_customer | null;
}
