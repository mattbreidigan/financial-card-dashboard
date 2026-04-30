/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceState } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: GetActiveCardStatus
// ====================================================

export interface GetActiveCardStatus_account_cardDetails {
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

export interface GetActiveCardStatus_account {
  __typename: "Account";
  id: string;
  cardDetails: GetActiveCardStatus_account_cardDetails;
}

export interface GetActiveCardStatus {
  account: GetActiveCardStatus_account | null;
}

export interface GetActiveCardStatusVariables {
  accountId: string;
}
