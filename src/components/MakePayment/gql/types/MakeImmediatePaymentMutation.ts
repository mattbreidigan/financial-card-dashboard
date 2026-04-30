/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { TransactionMethod, Source, ActivityState, ActivityType } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL mutation operation: MakeImmediatePaymentMutation
// ====================================================

export interface MakeImmediatePaymentMutation_makePayment_fundingAccount {
  __typename: "FundingAccount";
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
}

export interface MakeImmediatePaymentMutation_makePayment {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: MakeImmediatePaymentMutation_makePayment_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}

export interface MakeImmediatePaymentMutation {
  /**
   * Makes an immediate payment towards user's account.
   */
  makePayment: MakeImmediatePaymentMutation_makePayment;
}

export interface MakeImmediatePaymentMutationVariables {
  accountId: string;
  amount: Orchestrator.Long;
  fundingAccountId: Orchestrator.Long;
  idempotencyKey: string;
  txMethod: TransactionMethod;
  source: Source;
}
