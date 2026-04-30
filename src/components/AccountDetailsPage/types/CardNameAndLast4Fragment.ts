/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL fragment: CardNameAndLast4Fragment
// ====================================================

export interface CardNameAndLast4Fragment {
  __typename: "AccountDetails";
  id: string;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
  cardLast4: string | null;
}
