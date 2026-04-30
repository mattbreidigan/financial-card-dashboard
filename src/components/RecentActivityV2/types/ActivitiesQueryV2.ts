/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { ActivityState, ActivityType } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: ActivitiesQueryV2
// ====================================================

export interface ActivitiesQueryV2_account_activities {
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

export interface ActivitiesQueryV2_account {
  __typename: "Account";
  id: string;
  activities: ActivitiesQueryV2_account_activities[];
}

export interface ActivitiesQueryV2 {
  account: ActivitiesQueryV2_account | null;
}

export interface ActivitiesQueryV2Variables {
  accountId: string;
}
