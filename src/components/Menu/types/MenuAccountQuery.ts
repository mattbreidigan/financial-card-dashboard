/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceType, IssuanceState } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: MenuAccountQuery
// ====================================================

export interface MenuAccountQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface MenuAccountQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * Contains values of [NEW, REPLACEMENT]. Determined on the presence or absence of a 'LastRequestDate' from TSYS
   */
  issuanceType: IssuanceType | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
}

export interface MenuAccountQuery_account {
  __typename: "Account";
  id: string;
  statuses: MenuAccountQuery_account_statuses;
  cardDetails: MenuAccountQuery_account_cardDetails;
}

export interface MenuAccountQuery {
  account: MenuAccountQuery_account | null;
}

export interface MenuAccountQueryVariables {
  accountId: string;
}
