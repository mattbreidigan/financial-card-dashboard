/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { FundingAccountValidationMethod } from "./../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: FundingAccounts
// ====================================================

export interface FundingAccounts_fundingAccounts_balances {
  __typename: "Balance";
  /**
   * Balance of funding account in cents
   */
  balance: Orchestrator.Long | null;
}

export interface FundingAccounts_fundingAccounts {
  __typename: "FundingAccount";
  /**
   * Balances provided by third-parties (e.g. Plaid)
   */
  balances: FundingAccounts_fundingAccounts_balances[] | null;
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

export interface FundingAccounts {
  fundingAccounts: FundingAccounts_fundingAccounts[] | null;
}
