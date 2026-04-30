/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: cvvVerification
// ====================================================

export interface cvvVerification_account_cvvVerification {
  __typename: "CvvVerification";
  /**
   * An int representing how many attempts are remaining before account updates are blocked.
   */
  remainingSubmissions: number | null;
  /**
   * A String with a statement explaining how many attempts are remaining before account updates are blocked.
   */
  remainingSubmissionsText: string | null;
  /**
   * Boolean value representing rather or not the account is locked out from account updates.
   */
  isLockedOut: boolean | null;
  /**
   * Boolean value representing rather or not the cvv is verified
   */
  isCvvVerified: boolean | null;
  /**
   * The CVV that was succesfully validated.
   */
  tokenizedCvv: string | null;
}

export interface cvvVerification_account {
  __typename: "Account";
  id: string;
  cvvVerification: cvvVerification_account_cvvVerification | null;
}

export interface cvvVerification {
  account: cvvVerification_account | null;
}

export interface cvvVerificationVariables {
  accountId: string;
  tokenizedCvv: string;
}
