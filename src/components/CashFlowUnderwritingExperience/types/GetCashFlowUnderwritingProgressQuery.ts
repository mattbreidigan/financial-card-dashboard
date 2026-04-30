/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetCashFlowUnderwritingProgressQuery
// ====================================================

export interface GetCashFlowUnderwritingProgressQuery_cashFlowUnderwritingProgress {
  __typename: "CashFlowUnderwritingProgressResponse";
  eligible: boolean;
  evaluationStatus: string | null;
  offerExpirationDate: string | null;
  lineIncreaseAmount: number | null;
  nextEvaluationDate: string | null;
}

export interface GetCashFlowUnderwritingProgressQuery {
  cashFlowUnderwritingProgress: GetCashFlowUnderwritingProgressQuery_cashFlowUnderwritingProgress | null;
}

export interface GetCashFlowUnderwritingProgressQueryVariables {
  accountId: string;
}
