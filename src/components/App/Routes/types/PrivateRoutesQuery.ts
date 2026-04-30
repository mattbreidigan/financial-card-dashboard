/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: PrivateRoutesQuery
// ====================================================

export interface PrivateRoutesQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
}

export interface PrivateRoutesQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: PrivateRoutesQuery_customer_contactInfo;
}

export interface PrivateRoutesQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether account is payment plan eligible
   */
  isPaymentPlanEligible: boolean;
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Flag indicating whether the account has declared bankruptcy
   */
  isBankrupt: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
  /**
   * Flag indication whether account can make payment with debit
   */
  isDebitEligible: boolean;
}

export interface PrivateRoutesQuery_account_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Total outstanding balance including pending debits and credits
   */
  currentBalance: number;
}

export interface PrivateRoutesQuery_account {
  __typename: "Account";
  id: string;
  statuses: PrivateRoutesQuery_account_statuses;
  balanceInfo: PrivateRoutesQuery_account_balanceInfo;
}

export interface PrivateRoutesQuery {
  customer: PrivateRoutesQuery_customer | null;
  account: PrivateRoutesQuery_account | null;
}

export interface PrivateRoutesQueryVariables {
  accountId: string;
}
