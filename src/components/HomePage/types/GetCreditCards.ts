/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetCreditCards
// ====================================================

export interface GetCreditCards_creditCards_securedCardInfo_currentAmount {
  __typename: "Amount";
  value: number;
}

export interface GetCreditCards_creditCards_securedCardInfo {
  __typename: "SecuredCardInfo";
  currentAmount: GetCreditCards_creditCards_securedCardInfo_currentAmount | null;
}

export interface GetCreditCards_creditCards {
  __typename: "AccountDetails";
  id: string;
  availableCredit: number | null;
  currentBalance: number | null;
  cardLast4: string | null;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
  securedCardInfo: GetCreditCards_creditCards_securedCardInfo | null;
}

export interface GetCreditCards {
  /**
   * Returns a list of credit card accounts with summary details
   */
  creditCards: GetCreditCards_creditCards[];
}
