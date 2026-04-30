/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: ActivateCardMutation
// ====================================================

export interface ActivateCardMutation_activateCard {
  __typename: "CardActivationResponse";
  activationStatus: string;
}

export interface ActivateCardMutation {
  /**
   * Attempts to activate specified card.
   */
  activateCard: ActivateCardMutation_activateCard;
}

export interface ActivateCardMutationVariables {
  accountId: string;
  last4OfSSN: string;
  last4OfCard: string;
  dateOfBirth: string;
  zipCode: string;
}
