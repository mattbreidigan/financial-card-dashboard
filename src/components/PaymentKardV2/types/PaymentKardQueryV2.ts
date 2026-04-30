/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: PaymentKardQueryV2
// ====================================================

export interface PaymentKardQueryV2_account_upcomingPayments {
  __typename: "Payment";
  id: string;
  amount: number;
  date: string;
}

export interface PaymentKardQueryV2_account_autopay {
  __typename: "Autopay";
  id: string;
  amount: number;
  nextPaymentDate: string | null;
}

export interface PaymentKardQueryV2_account {
  __typename: "Account";
  id: string;
  upcomingPayments: PaymentKardQueryV2_account_upcomingPayments[];
  autopay: PaymentKardQueryV2_account_autopay[];
}

export interface PaymentKardQueryV2 {
  account: PaymentKardQueryV2_account | null;
}

export interface PaymentKardQueryV2Variables {
  accountId: string;
}
