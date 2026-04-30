/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

import { IssuanceType, IssuanceState } from "./../../../graphql/globalTypes";

// ====================================================
// GraphQL query operation: AccountSummaryPageQuery
// ====================================================

export interface AccountSummaryPageQuery_customer_accounts {
  __typename: "SimpleAccount";
  id: string;
}

export interface AccountSummaryPageQuery_customer_contactInfo {
  __typename: "ContactInfo";
  /**
   * Primary Contact email of Customer
   */
  email: string | null;
  /**
   * First Name of the Customer
   */
  firstName: string;
}

export interface AccountSummaryPageQuery_customer {
  __typename: "Customer";
  id: string;
  accounts: AccountSummaryPageQuery_customer_accounts[];
  contactInfo: AccountSummaryPageQuery_customer_contactInfo;
}

export interface AccountSummaryPageQuery_account_statuses {
  __typename: "AccountStatuses";
  /**
   * Flag indicating whether an account has been flagged for app fraud (TSys CW-09)
   */
  hasAppFraud: boolean;
  /**
   * Flag indicating whether the account is charged off
   */
  isChargedOff: boolean;
}

export interface AccountSummaryPageQuery_account_cardDetails {
  __typename: "Card";
  /**
   * Last 4 digits of the Card's PAN
   */
  last4: string | null;
  /**
   * Contains values of [NEW, REPLACEMENT]. Determined on the presence or absence of a 'LastRequestDate' from TSYS
   */
  issuanceType: IssuanceType | null;
  /**
   * Contains values of [PRE_MAILED, MAILED, DELAYED, RETURNED, ACTIVATED, CANCELED]. Determinations use Account Statuses, LastRequestDate, DateOpened, and isActivated values from TSYS
   */
  issuanceState: IssuanceState;
}

export interface AccountSummaryPageQuery_account {
  __typename: "Account";
  id: string;
  statuses: AccountSummaryPageQuery_account_statuses;
  cardDetails: AccountSummaryPageQuery_account_cardDetails;
}

export interface AccountSummaryPageQuery_accountDetails {
  __typename: "AccountDetails";
  id: string;
  /**
   * The account's subProduct name if multicard flag is on, or product name if the flag is off
   */
  name: string | null;
}

export interface AccountSummaryPageQuery {
  customer: AccountSummaryPageQuery_customer | null;
  account: AccountSummaryPageQuery_account | null;
  accountDetails: AccountSummaryPageQuery_accountDetails | null;
}

export interface AccountSummaryPageQueryVariables {
  accountId: string;
}
