/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AddressQuery
// ====================================================

export interface AddressQuery_customer_contactInfo_address {
  __typename: "Address";
  street1: string | null;
  street2: string | null;
  city: string | null;
  postalCode: string | null;
  state: string | null;
}

export interface AddressQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * The Primary Address provided by the Customer
   */
  address: AddressQuery_customer_contactInfo_address;
}

export interface AddressQuery_customer {
  __typename: "Customer";
  contactInfo: AddressQuery_customer_contactInfo;
}

export interface AddressQuery {
  customer: AddressQuery_customer | null;
}
