/* tslint:disable */
/* eslint-disable */
// @generated
// This file was automatically generated and should not be edited.

//==============================================================
// START Enums and Input Objects
//==============================================================

export enum AccountType {
  CREDIT_CARD = "CREDIT_CARD",
}

export enum ActivityState {
  CANCELLED = "CANCELLED",
  ERROR = "ERROR",
  INCOMPLETE = "INCOMPLETE",
  PENDING = "PENDING",
  POSTED = "POSTED",
  RETURNED = "RETURNED",
  SCHEDULED = "SCHEDULED",
  SUBMITTED = "SUBMITTED",
}

export enum ActivityType {
  CREDIT = "CREDIT",
  PAYMENT = "PAYMENT",
  PURCHASE = "PURCHASE",
  REWARD = "REWARD",
}

export enum Channel {
  AGENT = "AGENT",
  IVR = "IVR",
  MOBILE = "MOBILE",
  WEB = "WEB",
}

export enum FundingAccountStatus {
  DEFAULT = "DEFAULT",
  DISABLED = "DISABLED",
  ENABLED = "ENABLED",
  NON_OPERATIONAL = "NON_OPERATIONAL",
}

export enum FundingAccountValidationMethod {
  PAYMENT_PROCESSOR = "PAYMENT_PROCESSOR",
  PLAID = "PLAID",
}

export enum IssuanceState {
  ACTIVATED = "ACTIVATED",
  CANCELED = "CANCELED",
  DELAYED = "DELAYED",
  MAILED = "MAILED",
  PRE_MAILED = "PRE_MAILED",
  RETURNED = "RETURNED",
}

export enum IssuanceType {
  NEW = "NEW",
  REPLACEMENT = "REPLACEMENT",
}

export enum PastDueStatus {
  PAST_DUE_121_150_DAYS = "PAST_DUE_121_150_DAYS",
  PAST_DUE_151_180_DAYS = "PAST_DUE_151_180_DAYS",
  PAST_DUE_181_210_DAYS = "PAST_DUE_181_210_DAYS",
  PAST_DUE_1_30_DAYS = "PAST_DUE_1_30_DAYS",
  PAST_DUE_211_240_DAYS = "PAST_DUE_211_240_DAYS",
  PAST_DUE_241_270_DAYS = "PAST_DUE_241_270_DAYS",
  PAST_DUE_271_300_DAYS = "PAST_DUE_271_300_DAYS",
  PAST_DUE_301_330_DAYS = "PAST_DUE_301_330_DAYS",
  PAST_DUE_31_60_DAYS = "PAST_DUE_31_60_DAYS",
  PAST_DUE_331_PLUS_DAYS = "PAST_DUE_331_PLUS_DAYS",
  PAST_DUE_61_90_DAYS = "PAST_DUE_61_90_DAYS",
  PAST_DUE_91_120_DAYS = "PAST_DUE_91_120_DAYS",
  UNKNOWN = "UNKNOWN",
}

export enum PaymentType {
  MONTHLY_CURRENT_BALANCE = "MONTHLY_CURRENT_BALANCE",
  MONTHLY_FIXED = "MONTHLY_FIXED",
  MONTHLY_MINIMUM = "MONTHLY_MINIMUM",
  MONTHLY_STATEMENT_BALANCE = "MONTHLY_STATEMENT_BALANCE",
  ONE_TIME_CURRENT_BALANCE = "ONE_TIME_CURRENT_BALANCE",
  ONE_TIME_FIXED = "ONE_TIME_FIXED",
  ONE_TIME_MINIMUM = "ONE_TIME_MINIMUM",
  ONE_TIME_STATEMENT_BALANCE = "ONE_TIME_STATEMENT_BALANCE",
  UNKNOWN = "UNKNOWN",
}

export enum ScheduleStatus {
  ACTIVE = "ACTIVE",
  CANCELLED = "CANCELLED",
  COMPLETE = "COMPLETE",
  COMPLETED = "COMPLETED",
}

export enum Source {
  AGENT_TOOL = "AGENT_TOOL",
  IVR = "IVR",
  MOBILE = "MOBILE",
  UNKNOWN = "UNKNOWN",
  WEB = "WEB",
}

export enum TransactionMethod {
  ACH = "ACH",
  DEBIT = "DEBIT",
  MISSION_MONEY = "MISSION_MONEY",
  UNKNOWN = "UNKNOWN",
}

/**
 * A Directive can be adjacent to many parts of the GraphQL language, a __DirectiveLocation describes one such possible adjacencies.
 */
export enum __DirectiveLocation {
  ARGUMENT_DEFINITION = "ARGUMENT_DEFINITION",
  ENUM = "ENUM",
  ENUM_VALUE = "ENUM_VALUE",
  FIELD = "FIELD",
  FIELD_DEFINITION = "FIELD_DEFINITION",
  FRAGMENT_DEFINITION = "FRAGMENT_DEFINITION",
  FRAGMENT_SPREAD = "FRAGMENT_SPREAD",
  INLINE_FRAGMENT = "INLINE_FRAGMENT",
  INPUT_FIELD_DEFINITION = "INPUT_FIELD_DEFINITION",
  INPUT_OBJECT = "INPUT_OBJECT",
  INTERFACE = "INTERFACE",
  MUTATION = "MUTATION",
  OBJECT = "OBJECT",
  QUERY = "QUERY",
  SCALAR = "SCALAR",
  SCHEMA = "SCHEMA",
  SUBSCRIPTION = "SUBSCRIPTION",
  UNION = "UNION",
  VARIABLE_DEFINITION = "VARIABLE_DEFINITION",
}

/**
 * An enum describing what kind of type a given `__Type` is.
 */
export enum __TypeKind {
  ENUM = "ENUM",
  INPUT_OBJECT = "INPUT_OBJECT",
  INTERFACE = "INTERFACE",
  LIST = "LIST",
  NON_NULL = "NON_NULL",
  OBJECT = "OBJECT",
  SCALAR = "SCALAR",
  UNION = "UNION",
}

//==============================================================
// END Enums and Input Objects
//==============================================================
