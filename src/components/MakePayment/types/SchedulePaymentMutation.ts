/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { Source, PaymentType, AccountType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL mutation operation: SchedulePaymentMutation
// ====================================================

export interface SchedulePaymentMutation_createScheduledPayment_fundingAccount {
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

export interface SchedulePaymentMutation_createScheduledPayment {
  __typename: "ScheduledPayment";
  id: string;
  amount: number;
  confirmationId: string | null;
  nextPaymentDate: string | null;
  paymentType: PaymentType;
  fundingAccount: SchedulePaymentMutation_createScheduledPayment_fundingAccount;
}

export interface SchedulePaymentMutation {
  /**
   *  The service is used to schedule one time payment. Amount will be zero for
   * policy types other than FIXED e.g: ONE_TIME_MINIMUM,
   * ONE_TIME_STATEMENT_BALANCEpaymentDate will be used for schedule payment date
   * and UI needs to send to down stream
   */
  createScheduledPayment: SchedulePaymentMutation_createScheduledPayment;
}

export interface SchedulePaymentMutationVariables {
  accountId: string;
  source: Source;
  fundingAccountId: Orchestrator.Long;
  paymentType: PaymentType;
  accountType: AccountType;
  amount: number;
  paymentDate: string;
}
