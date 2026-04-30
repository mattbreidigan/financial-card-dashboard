/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL mutation operation: UpdateFinancialInfo
// ====================================================

export interface UpdateFinancialInfo_updateFinancialInfo {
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
   * Should the user get touted about clip
   */
  shouldGetCLIPTout: boolean | null;
  /**
   * Is the user eligible for updating financial information
   */
  eligibleForUpdate: boolean | null;
}

export interface UpdateFinancialInfo {
  /**
   * Updates financial info
   */
  updateFinancialInfo: UpdateFinancialInfo_updateFinancialInfo;
}

export interface UpdateFinancialInfoVariables {
  annualIncome: number;
  monthlyLiving: number;
}
