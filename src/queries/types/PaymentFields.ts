/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from "./../../graphql/globalTypes";

// ====================================================
// GraphQL fragment: PaymentFields
// ====================================================

export interface PaymentFields_fundingAccount {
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

export interface PaymentFields {
  __typename: "Payment";
  amount: number;
  date: string;
  description: string;
  /**
   * Information about where the payment came from
   */
  fundingAccount: PaymentFields_fundingAccount | null;
  id: string;
  reference: string | null;
  state: ActivityState;
  type: ActivityType;
}
