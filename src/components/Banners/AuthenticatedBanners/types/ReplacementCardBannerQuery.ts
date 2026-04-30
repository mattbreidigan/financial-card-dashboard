/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceState, IssuanceType } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: ReplacementCardBannerQuery
// ====================================================

export interface ReplacementCardBannerQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
}

export interface ReplacementCardBannerQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
  /**
   * Contains values of [NEW, REPLACEMENT]. Determined on the presence or absence of a 'LastRequestDate' from TSYS
   */
  issuanceType: IssuanceType | null;
}

export interface ReplacementCardBannerQuery_account {
  __typename: "Account";
  id: string;
  statuses: ReplacementCardBannerQuery_account_statuses;
  cardDetails: ReplacementCardBannerQuery_account_cardDetails;
}

export interface ReplacementCardBannerQuery {
  account: ReplacementCardBannerQuery_account | null;
}

export interface ReplacementCardBannerQueryVariables {
  accountId: string;
}
