/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: GetFinancialInfo
// ====================================================

export interface GetFinancialInfo_customer_financialInfo {
  __typename: "FinancialInfo";
  /**
   * The users monthly income
   */
  annualIncome: number | null;
  /**
   * The users monthly living
   */
  monthlyLiving: number | null;
  /**
   * Is the user eligible for updating financial information
   */
  eligibleForUpdate: boolean | null;
}

export interface GetFinancialInfo_customer {
  __typename: "Customer";
  id: string;
  financialInfo: GetFinancialInfo_customer_financialInfo | null;
}

export interface GetFinancialInfo {
  customer: GetFinancialInfo_customer | null;
}
