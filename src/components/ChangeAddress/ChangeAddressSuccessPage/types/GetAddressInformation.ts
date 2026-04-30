/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetAddressInformation
// ====================================================

export interface GetAddressInformation_customer_contactInfo_address {
  __typename: "Address";
  city: string | null;
  postalCode: string | null;
  state: string | null;
  street1: string | null;
  street2: string | null;
}

export interface GetAddressInformation_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
  /**
   * Primary Phone Number formatted as (###) ### - ####
   */
  phoneNumber: string | null;
  /**
   * First Name of the Customer
   */
  firstName: string;
  /**
   * Last Name of the Customer
   */
  lastName: string;
  /**
   * The Primary Address provided by the Customer
   */
  address: GetAddressInformation_customer_contactInfo_address;
}

export interface GetAddressInformation_customer {
  __typename: "Customer";
  id: string;
  contactInfo: GetAddressInformation_customer_contactInfo;
}

export interface GetAddressInformation {
  customer: GetAddressInformation_customer | null;
}
