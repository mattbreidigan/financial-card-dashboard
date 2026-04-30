import { ActivityState, ActivityType } from 'graphql/globalTypes';
import { FormValues } from '../SecureForm';
/**
 * Ids used as keys for configuration of the VGS Collect form
 * upon initialization
 */
export enum FieldId {
  CardNumber = '#vgsc-card-number',
  Expiration = '#vgsc-expiration',
  HolderName = '#vgsc-holder-name',
  PostalCode = '#vgsc-postal-code',
  SecurityCode = '#vgsc-security-code',
}

/** Names used as keys for VGS form state */
export enum FieldName {
  HolderName = 'holderName',
  CardNumber = 'cardNumber',
  Expiration = 'expiration',
  PostalCode = 'postalCode',
  SecurityCode = 'securityCode',
}

export interface SubmitCardPaymentSuccess {
  state: ActivityState;
  id: string;
  date: string;
  amount: number;
  type: ActivityType.PAYMENT;
  redirectURL?: string;
}

export interface SubmitCardPaymentFailure {
  status?: number;
  errors: string[];
}

export type SubmitCardPaymentResponse =
  | SubmitCardPaymentSuccess
  | SubmitCardPaymentFailure;

export type SubmitCardPayment = (
  data: (formValues: FormValues) => void | Record<string, any>,
  onComplete: (reponse: SubmitCardPaymentResponse) => void,
) => void;

export interface IBankCardDetails {
  submitCardPayment: SubmitCardPayment;
}

/*
 * Since this request is a gql mutation, it will come back with a 200
 * as long as it was parsed by the gql server, even if the downstream
 * request had an error. Anything other than a 200 means the request
 * failed before it got to the gql server.
 */
const isValidStatus = (status: number | undefined): boolean =>
  status != 200 && status != undefined;

export const isSubmitCardPaymentFailure = (
  response: SubmitCardPaymentResponse,
): response is SubmitCardPaymentFailure =>
  (response as SubmitCardPaymentFailure).errors != undefined ||
  isValidStatus((response as SubmitCardPaymentFailure).status);
export const isSubmitCardPaymentSuccess = (
  response: SubmitCardPaymentResponse,
): response is SubmitCardPaymentSuccess =>
  (response as SubmitCardPaymentSuccess).id != undefined;
