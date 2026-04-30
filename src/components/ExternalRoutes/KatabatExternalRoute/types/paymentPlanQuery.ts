/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: PaymentPlanQuery
// ====================================================

export interface PaymentPlanQuery_account {
  __typename: "Account";
  id: string;
  paymentPlanUrl: string;
}

export interface PaymentPlanQuery {
  account: PaymentPlanQuery_account | null;
}

export interface PaymentPlanQueryVariables {
  accountId: string;
}
