/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetChangeAddressMfaQuery
// ====================================================

export interface GetChangeAddressMfaQuery_customer_contactInfo_addressChangeEligibility {
  __typename: "AddressChangeEligibility";
  /**
   * Indicates if the account is in a state to be able to change address
   */
  isEligible: boolean;
  /**
   * Indicates if MFA is required to change address
   */
  mfaRequired: boolean;
}

export interface GetChangeAddressMfaQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Provides if Customer is eligible to change address and if not, why
   */
  addressChangeEligibility: GetChangeAddressMfaQuery_customer_contactInfo_addressChangeEligibility;
}

export interface GetChangeAddressMfaQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: GetChangeAddressMfaQuery_customer_contactInfo;
}

export interface GetChangeAddressMfaQuery {
  customer: GetChangeAddressMfaQuery_customer | null;
}
