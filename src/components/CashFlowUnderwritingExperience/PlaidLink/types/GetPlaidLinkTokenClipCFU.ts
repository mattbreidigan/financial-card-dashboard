/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetPlaidLinkTokenClipCFU
// ====================================================

export interface GetPlaidLinkTokenClipCFU_plaidLinkToken_productRegistration_productAccess {
  __typename: "ProductAccess";
  /**
   * Access Token Id.
   */
  accessTokenId: string | null;
}

export interface GetPlaidLinkTokenClipCFU_plaidLinkToken_productRegistration {
  __typename: "ProductRegistration";
  /**
   * Product Access by MissionLane.
   */
  productAccess: GetPlaidLinkTokenClipCFU_plaidLinkToken_productRegistration_productAccess[];
}

export interface GetPlaidLinkTokenClipCFU_plaidLinkToken {
  __typename: "LinkTokenResponse";
  /**
   * Token of plaid.
   */
  token: string;
  /**
   * Product Registration by MissionLane.
   */
  productRegistration: GetPlaidLinkTokenClipCFU_plaidLinkToken_productRegistration;
}

export interface GetPlaidLinkTokenClipCFU {
  plaidLinkToken: GetPlaidLinkTokenClipCFU_plaidLinkToken;
}
