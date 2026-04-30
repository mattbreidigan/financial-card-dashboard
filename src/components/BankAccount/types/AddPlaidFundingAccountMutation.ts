/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { Channel, FundingAccountValidationMethod } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL mutation operation: AddPlaidFundingAccountMutation
// ====================================================

export interface AddPlaidFundingAccountMutation_linkFundingAccount_balances {
  __typename: "Balance";
  /**
   * Balance of funding account in cents
   */
  balance: Orchestrator.Long | null;
}

export interface AddPlaidFundingAccountMutation_linkFundingAccount {
  __typename: "FundingAccount";
  /**
   * Balances provided by third-parties (e.g. Plaid)
   */
  balances: AddPlaidFundingAccountMutation_linkFundingAccount_balances[] | null;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * True if the status of the funding account is DEFAULT.
   */
  isDefault: boolean;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
  validationMethod: FundingAccountValidationMethod | null;
  /**
   * Routing number of the ML funding account.
   */
  routingNumber: string;
}

export interface AddPlaidFundingAccountMutation {
  /**
   * Links a MissionLane funding account to Plaid
   */
  linkFundingAccount: AddPlaidFundingAccountMutation_linkFundingAccount | null;
}

export interface AddPlaidFundingAccountMutationVariables {
  accessTokenId: string;
  externalFundingAccountId: string;
  channel?: Channel | null;
}
