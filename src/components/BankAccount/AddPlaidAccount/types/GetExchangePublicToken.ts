/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetExchangePublicToken
// ====================================================

export interface GetExchangePublicToken_exchangePublicToken {
  __typename: "PublicTokenResponse";
  /**
   * Id of access token
   */
  accessTokenId: string;
}

export interface GetExchangePublicToken {
  exchangePublicToken: GetExchangePublicToken_exchangePublicToken | null;
}

export interface GetExchangePublicTokenVariables {
  accessTokenId: string;
  publicToken: string;
}
