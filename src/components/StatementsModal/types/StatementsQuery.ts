/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

// ====================================================
// GraphQL query operation: StatementsQuery
// ====================================================

export interface StatementsQuery_statementLinks_statements {
  __typename: "Statement";
  /**
   * ID of the statement
   */
  id: string;
  /**
   * URL corresponding to statement
   */
  documentUrl: string;
  /**
   * Statement period end date
   */
  date: string;
}

export interface StatementsQuery_statementLinks {
  __typename: "StatementLinks";
  statements: StatementsQuery_statementLinks_statements[];
}

export interface StatementsQuery {
  statementLinks: StatementsQuery_statementLinks | null;
}

export interface StatementsQueryVariables {
  accountId: string;
}
