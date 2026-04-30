/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetMyProfileInfo
// ====================================================

export interface GetMyProfileInfo_customer_contactInfo_address {
  __typename: "Address";
  city: string | null;
  postalCode: string | null;
  state: string | null;
  street1: string | null;
  street2: string | null;
}

export interface GetMyProfileInfo_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * The Primary Address provided by the Customer
   */
  address: GetMyProfileInfo_customer_contactInfo_address;
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
  /**
   * Primary Phone Number formatted as (###) ### - ####
   */
  phoneNumber: string | null;
}

export interface GetMyProfileInfo_customer_financialInfo {
  __typename: "FinancialInfo";
  /**
   * The users monthly income
   */
  annualIncome: number | null;
  /**
   * The users monthly living
   */
  monthlyLiving: number | null;
  /**
   * Is the user eligible for updating financial information
   */
  eligibleForUpdate: boolean | null;
}

export interface GetMyProfileInfo_customer {
  __typename: "Customer";
  id: string;
  contactInfo: GetMyProfileInfo_customer_contactInfo;
  financialInfo: GetMyProfileInfo_customer_financialInfo | null;
}

export interface GetMyProfileInfo {
  customer: GetMyProfileInfo_customer | null;
}
