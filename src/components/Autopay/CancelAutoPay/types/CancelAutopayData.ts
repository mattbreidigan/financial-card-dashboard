/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { PaymentType } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: CancelAutopayData
// ====================================================

export interface CancelAutopayData_account_autopay_fundingAccount {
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

export interface CancelAutopayData_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  nextPaymentDate: string | null;
  fundingAccount: CancelAutopayData_account_autopay_fundingAccount;
}

export interface CancelAutopayData_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
}

export interface CancelAutopayData_account {
  __typename: "Account";
  id: string;
  autopay: CancelAutopayData_account_autopay[];
  cardDetails: CancelAutopayData_account_cardDetails;
}

export interface CancelAutopayData {
  account: CancelAutopayData_account | null;
}

export interface CancelAutopayDataVariables {
  accountId: string;
}
