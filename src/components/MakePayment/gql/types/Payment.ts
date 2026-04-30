/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState } from "./../../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: Payment
// ====================================================

export interface Payment_payment {
  __typename: "Payment";
  id: string;
  state: ActivityState;
}

export interface Payment {
  payment: Payment_payment | null;
}

export interface PaymentVariables {
  reference: string;
  accountId: string;
}
