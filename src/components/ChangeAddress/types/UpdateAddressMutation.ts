/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateAddressMutation
// ====================================================

export interface UpdateAddressMutation_updateAddress {
  __typename: "Address";
  street1: string | null;
  street2: string | null;
  city: string | null;
  state: string | null;
  postalCode: string | null;
}

export interface UpdateAddressMutation {
  /**
   * Attempts to update account address
   */
  updateAddress: UpdateAddressMutation_updateAddress;
}

export interface UpdateAddressMutationVariables {
  street1: string;
  street2?: string | null;
  city: string;
  state: string;
  postalCode: string;
}
