/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetAddressChangeEligibility
// ====================================================

export interface GetAddressChangeEligibility_customer_contactInfo_addressChangeEligibility {
  __typename: "AddressChangeEligibility";
  /**
   * Indicates if the account is in a state to be able to change address
   */
  isEligible: boolean;
}

export interface GetAddressChangeEligibility_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Provides if Customer is eligible to change address and if not, why
   */
  addressChangeEligibility: GetAddressChangeEligibility_customer_contactInfo_addressChangeEligibility;
}

export interface GetAddressChangeEligibility_customer {
  __typename: "Customer";
  id: string;
  contactInfo: GetAddressChangeEligibility_customer_contactInfo;
}

export interface GetAddressChangeEligibility {
  customer: GetAddressChangeEligibility_customer | null;
}
