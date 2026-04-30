/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetCustomerNameQuery
// ====================================================

export interface GetCustomerNameQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * First Name of the Customer
   */
  firstName: string;
  /**
   * Last Name of the Customer
   */
  lastName: string;
}

export interface GetCustomerNameQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: GetCustomerNameQuery_customer_contactInfo;
}

export interface GetCustomerNameQuery {
  customer: GetCustomerNameQuery_customer | null;
}
