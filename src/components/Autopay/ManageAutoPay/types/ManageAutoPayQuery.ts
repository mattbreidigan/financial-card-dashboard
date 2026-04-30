/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceType, IssuanceState, PaymentType } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: ManageAutoPayQuery
// ====================================================

export interface ManageAutoPayQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * Contains values of [NEW, REPLACEMENT]. Determined on the presence or absence of a 'LastRequestDate' from TSYS
   */
  issuanceType: IssuanceType | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
}

export interface ManageAutoPayQuery_account_autopay_fundingAccount {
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

export interface ManageAutoPayQuery_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  paymentType: PaymentType;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  /**
   * PDF link to the efta document
   */
  eftaUrl: string | null;
  nextPaymentDate: string | null;
  fundingAccount: ManageAutoPayQuery_account_autopay_fundingAccount;
}

export interface ManageAutoPayQuery_account {
  __typename: "Account";
  id: string;
  cardDetails: ManageAutoPayQuery_account_cardDetails;
  autopay: ManageAutoPayQuery_account_autopay[];
}

export interface ManageAutoPayQuery {
  account: ManageAutoPayQuery_account | null;
}

export interface ManageAutoPayQueryVariables {
  accountId: string;
}
