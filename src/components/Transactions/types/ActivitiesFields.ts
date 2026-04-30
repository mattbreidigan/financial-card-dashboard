/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL fragment: ActivitiesFields
// ====================================================

export interface ActivitiesFields {
  __typename: "Payment" | "PaymentBeta" | "Transaction";
  /**
   * A unique id specific to a singular transaction/payment
   */
  id: string;
  /**
   * State of the activity
   */
  state: ActivityState;
  /**
   * Mostly determines if the activity is a payment or purchase
   */
  type: ActivityType;
  description: string;
  /**
   * The amount, in cents, an activity was for
   */
  amount: number;
  /**
   * Date in seconds from epoch
   */
  date: string;
}
