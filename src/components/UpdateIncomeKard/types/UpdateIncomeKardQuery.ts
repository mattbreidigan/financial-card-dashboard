/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: UpdateIncomeKardQuery
// ====================================================

export interface UpdateIncomeKardQuery_customer_financialInfo {
  __typename: "FinancialInfo";
  /**
   * Should the user get touted about clip
   */
  shouldGetCLIPTout: boolean | null;
}

export interface UpdateIncomeKardQuery_customer {
  __typename: "Customer";
  id: string;
  financialInfo: UpdateIncomeKardQuery_customer_financialInfo | null;
}

export interface UpdateIncomeKardQuery {
  customer: UpdateIncomeKardQuery_customer | null;
}
