/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ModifyPIN
// ====================================================

export interface ModifyPIN_modifyPIN {
  __typename: "ModifyPinResponse";
  success: boolean;
}

export interface ModifyPIN {
  /**
   * Allows customer to modify cash advanced PIN
   */
  modifyPIN: ModifyPIN_modifyPIN;
}

export interface ModifyPINVariables {
  accountId: string;
  pin: string;
}
