/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PaymentType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: GetAutopay
// ====================================================

export interface GetAutopay_account_autopay_fundingAccount {
  __typename: "FundingAccount";
  /**
   * Id of the ML funding account, usually the mono Pump id.
   */
  id: Orchestrator.Long;
  /**
   * The last four digits of the account number.
   */
  numberLast4: string;
  /**
   * The name of the bank associated with this funding account.
   */
  bankName: string;
  /**
   * True if the status of the funding account is DEFAULT.
   */
  isDefault: boolean;
}

export interface GetAutopay_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  nextPaymentDate: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  fundingAccount: GetAutopay_account_autopay_fundingAccount;
}

export interface GetAutopay_account {
  __typename: "Account";
  id: string;
  autopay: GetAutopay_account_autopay[];
}

export interface GetAutopay {
  account: GetAutopay_account | null;
}

export interface GetAutopayVariables {
  accountId: string;
}
