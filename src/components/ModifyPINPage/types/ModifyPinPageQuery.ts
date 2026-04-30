/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: ModifyPinPageQuery
// ====================================================

export interface ModifyPinPageQuery_accountDetails {
  __typename: "AccountDetails";
  id: string;
  cardLast4: string | null;
}

export interface ModifyPinPageQuery {
  accountDetails: ModifyPinPageQuery_accountDetails | null;
}

export interface ModifyPinPageQueryVariables {
  accountId: string;
}
