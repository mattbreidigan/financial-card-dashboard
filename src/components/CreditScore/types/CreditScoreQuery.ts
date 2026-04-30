/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: CreditScoreQuery
// ====================================================

export interface CreditScoreQuery_customer_creditInfo {
  __typename: "CreditInfo";
  /**
   * Most recently fetched Credit Report Vantage Score
   */
  vantageScore: number;
  /**
   * Date and Time the scores were last fetched in ISO-8601
   */
  fetchedAtDateTime: string;
}

export interface CreditScoreQuery_customer {
  __typename: "Customer";
  id: string;
  creditInfo: CreditScoreQuery_customer_creditInfo | null;
}

export interface CreditScoreQuery {
  customer: CreditScoreQuery_customer | null;
}
