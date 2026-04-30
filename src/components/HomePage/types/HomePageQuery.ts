/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: HomePageQuery
// ====================================================

export interface HomePageQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * First Name of the Customer
   */
  firstName: string;
}

export interface HomePageQuery_customer {
  __typename: "Customer";
  contactInfo: HomePageQuery_customer_contactInfo;
}

export interface HomePageQuery {
  customer: HomePageQuery_customer | null;
}
