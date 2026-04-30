/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { Source, PaymentType, ScheduleStatus } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL mutation operation: UpdateAutopay
// ====================================================

export interface UpdateAutopay_updateAutopay_fundingAccount {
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

export interface UpdateAutopay_updateAutopay {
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
  fundingAccount: UpdateAutopay_updateAutopay_fundingAccount;
  id: string;
  nextPaymentDate: string | null;
  paymentType: PaymentType;
  /**
   * AutoPay schedule status (ACTIVE or CANCELLED)
   */
  scheduleStatus: ScheduleStatus | null;
}

export interface UpdateAutopay {
  /**
   * Updates autopay based on id.
   */
  updateAutopay: UpdateAutopay_updateAutopay;
}

export interface UpdateAutopayVariables {
  accountId: string;
  source: Source;
  id: string;
  authorizationText: string;
  fundingAccountId: Orchestrator.Long;
  paymentType: PaymentType;
  amount: number;
  dayOfMonth: number;
}
