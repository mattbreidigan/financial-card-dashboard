/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetAccountPageTitleQuery
// ====================================================

export interface GetAccountPageTitleQuery_accountDetails {
  __typename: "AccountDetails";
  id: string;
  cardLast4: string | null;
}

export interface GetAccountPageTitleQuery {
  accountDetails: GetAccountPageTitleQuery_accountDetails | null;
}

export interface GetAccountPageTitleQueryVariables {
  accountId: string;
}
