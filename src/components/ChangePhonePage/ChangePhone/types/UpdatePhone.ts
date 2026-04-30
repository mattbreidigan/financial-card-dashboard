/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdatePhone
// ====================================================

export interface UpdatePhone_updatePhone {
  __typename: "UpdatedPhone";
  phoneNumber: string | null;
}

export interface UpdatePhone {
  updatePhone: UpdatePhone_updatePhone;
}

export interface UpdatePhoneVariables {
  tokenizedCvv: string;
  updatedPhoneNumber: string;
  tmxSessionId: string;
}
