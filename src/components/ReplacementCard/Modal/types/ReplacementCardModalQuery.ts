/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceState } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: ReplacementCardModalQuery
// ====================================================

export interface ReplacementCardModalQuery_customer_contactInfo_address {
  __typename: "Address";
  street1: string | null;
  street2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
}

export interface ReplacementCardModalQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
  /**
   * The Primary Address provided by the Customer
   */
  address: ReplacementCardModalQuery_customer_contactInfo_address;
}

export interface ReplacementCardModalQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: ReplacementCardModalQuery_customer_contactInfo;
}

export interface ReplacementCardModalQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface ReplacementCardModalQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
}

export interface ReplacementCardModalQuery_account {
  __typename: "Account";
  id: string;
  statuses: ReplacementCardModalQuery_account_statuses;
  cardDetails: ReplacementCardModalQuery_account_cardDetails;
}

export interface ReplacementCardModalQuery {
  customer: ReplacementCardModalQuery_customer | null;
  account: ReplacementCardModalQuery_account | null;
}

export interface ReplacementCardModalQueryVariables {
  accountId: string;
}
