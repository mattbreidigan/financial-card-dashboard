/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: AccountDetailsPageQuery
// ====================================================

export interface AccountDetailsPageQuery_customer_contactInfo_address {
  __typename: "Address";
  city: string | null;
  postalCode: string | null;
  state: string | null;
  street1: string | null;
  street2: string | null;
}

export interface AccountDetailsPageQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * First Name of the Customer
   */
  firstName: string;
  /**
   * Last Name of the Customer
   */
  lastName: string;
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
  /**
   * Primary Phone Number formatted as (###) ### - ####
   */
  phoneNumber: string | null;
  /**
   * The Primary Address provided by the Customer
   */
  address: AccountDetailsPageQuery_customer_contactInfo_address;
}

export interface AccountDetailsPageQuery_customer {
  __typename: "Customer";
  id: string;
  contactInfo: AccountDetailsPageQuery_customer_contactInfo;
}

export interface AccountDetailsPageQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Determines if the pin of an account can be modified
   */
  canModifyPin: boolean;
}

export interface AccountDetailsPageQuery_account_pricingDetails {
  __typename: "Pricing";
  annualFee: number;
  isRewardsCard: boolean;
  purchaseApr: number;
  rewardsRate: number | null;
  creditLimit: number;
  cashAdvanceCreditLimit: number | null;
  cashAdvanceFeeExempt: boolean;
  cashAdvanceApr: number;
}

export interface AccountDetailsPageQuery_account_balanceInfo {
  __typename: "BalanceInfo";
  /**
   * Indicates the amount of credit currently available on the account.
   */
  availableCredit: number;
  /**
   * Total outstanding balance including pending debits and credits
   */
  currentBalance: number;
  /**
   * Total of all pending charge credits
   */
  pendingBalance: number;
  /**
   * Indicates the current statement balance of a specified account.
   */
  statementBalance: number;
  /**
   * Source path: 'cash.available.amount.value'
   */
  cashAdvanceAvailableCreditLimit: number;
}

export interface AccountDetailsPageQuery_account_paymentInfo {
  __typename: "PaymentInfo";
  lastPaymentDate: string | null;
  lastPaymentAmount: number | null;
  /**
   * The most recent date on which the account cycled. An account that has not cycled will not have one
   */
  lastStatementCloseDate: string | null;
  /**
   * Calculated future date based on the most recent Billing Day, should never be in the past but can be the current date
   */
  nextStatementCloseDate: string;
}

export interface AccountDetailsPageQuery_account {
  __typename: "Account";
  id: string;
  statuses: AccountDetailsPageQuery_account_statuses;
  pricingDetails: AccountDetailsPageQuery_account_pricingDetails;
  balanceInfo: AccountDetailsPageQuery_account_balanceInfo;
  paymentInfo: AccountDetailsPageQuery_account_paymentInfo;
}

export interface AccountDetailsPageQuery_cagByAccountId {
  __typename: "Cag";
  /**
   * Contains customer cag url
   */
  url: string | null;
}

export interface AccountDetailsPageQuery {
  customer: AccountDetailsPageQuery_customer | null;
  account: AccountDetailsPageQuery_account | null;
  cagByAccountId: AccountDetailsPageQuery_cagByAccountId;
}

export interface AccountDetailsPageQueryVariables {
  accountId: string;
}
