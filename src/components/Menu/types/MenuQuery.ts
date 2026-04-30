/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceType, IssuanceState } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: MenuQuery
// ====================================================

export interface MenuQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface MenuQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Contains values of [NEW, REPLACEMENT]. Determined on the presence or absence of a 'LastRequestDate' from TSYS
   */
  issuanceType: IssuanceType | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
}

export interface MenuQuery_account {
  __typename: "Account";
  id: string;
  statuses: MenuQuery_account_statuses;
  cardDetails: MenuQuery_account_cardDetails;
}

export interface MenuQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * First Name of the Customer
   */
  firstName: string;
}

export interface MenuQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: MenuQuery_customer_contactInfo;
}

export interface MenuQuery {
  account: MenuQuery_account | null;
  customer: MenuQuery_customer | null;
}

export interface MenuQueryVariables {
  accountId: string;
}
