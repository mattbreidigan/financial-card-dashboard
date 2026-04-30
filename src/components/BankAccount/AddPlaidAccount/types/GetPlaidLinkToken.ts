/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetPlaidLinkToken
// ====================================================

export interface GetPlaidLinkToken_plaidLinkToken_productRegistration_productAccess {
  __typename: "ProductAccess";
  /**
   * Access Token Id.
   */
  accessTokenId: string | null;
}

export interface GetPlaidLinkToken_plaidLinkToken_productRegistration {
  __typename: "ProductRegistration";
  /**
   * Product Access by MissionLane.
   */
  productAccess: GetPlaidLinkToken_plaidLinkToken_productRegistration_productAccess[];
}

export interface GetPlaidLinkToken_plaidLinkToken {
  __typename: "LinkTokenResponse";
  /**
   * Token of plaid.
   */
  token: string;
  /**
   * Product Registration by MissionLane.
   */
  productRegistration: GetPlaidLinkToken_plaidLinkToken_productRegistration;
}

export interface GetPlaidLinkToken {
  plaidLinkToken: GetPlaidLinkToken_plaidLinkToken;
}
