/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: getChangePhoneEligibility
// ====================================================

export interface getChangePhoneEligibility_creditCards {
  __typename: "AccountDetails";
  id: string;
}

export interface getChangePhoneEligibility_customer_contactInfo_fraudRulesEligibility {
  __typename: "FraudRulesEligibility";
  eligible: boolean;
}

export interface getChangePhoneEligibility_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Provides if Customer is eligible to change phone and if not, why
   */
  fraudRulesEligibility: getChangePhoneEligibility_customer_contactInfo_fraudRulesEligibility;
}

export interface getChangePhoneEligibility_customer {
  __typename: "Customer";
  contactInfo: getChangePhoneEligibility_customer_contactInfo;
}

export interface getChangePhoneEligibility {
  /**
   * Returns a list of credit card accounts with summary details
   */
  creditCards: getChangePhoneEligibility_creditCards[];
  customer: getChangePhoneEligibility_customer | null;
}
