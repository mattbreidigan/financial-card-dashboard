/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { Source, PaymentType, AccountType, ScheduleStatus } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL mutation operation: CreateAutopay
// ====================================================

export interface CreateAutopay_createAutopay_fundingAccount {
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
}

export interface CreateAutopay_createAutopay {
  __typename: "Autopay";
  amount: number;
  confirmationId: string | null;
  /**
   * The day of the month that autopay will make a payment
   */
  dayOfMonth: number;
  /**
   * PDF link to the efta document
   */
  eftaUrl: string | null;
  fundingAccount: CreateAutopay_createAutopay_fundingAccount;
  id: string;
  nextPaymentDate: string | null;
  paymentType: PaymentType;
  /**
   * AutoPay schedule status (ACTIVE or CANCELLED)
   */
  scheduleStatus: ScheduleStatus | null;
}

export interface CreateAutopay {
  /**
   * The service is used to schedule one time payment. Amount will be zero for policy types other than FIXED e.g: ONE_TIME_MINIMUM, ONE_TIME_STATEMENT_BALANCEpaymentDate will be used for schedule payment date and UI needs to send to down stream
   */
  createAutopay: CreateAutopay_createAutopay;
}

export interface CreateAutopayVariables {
  accountId: string;
  source: Source;
  authorizationText: string;
  fundingAccountId: Orchestrator.Long;
  paymentType: PaymentType;
  accountType: AccountType;
  amount: number;
  dayOfMonth: number;
}
