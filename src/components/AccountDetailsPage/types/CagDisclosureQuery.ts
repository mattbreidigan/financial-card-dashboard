/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CagDisclosureQuery
// ====================================================

export interface CagDisclosureQuery_cagByAccountId {
  __typename: "Cag";
  /**
   * The bank disclosure associated with the accounts bank
   */
  bankDisclosure: string | null;
}

export interface CagDisclosureQuery {
  cagByAccountId: CagDisclosureQuery_cagByAccountId;
}

export interface CagDisclosureQueryVariables {
  accountId: string;
}
