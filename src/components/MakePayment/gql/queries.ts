import { gql } from '@apollo/client';

import AUTOPAY_FIELDS from 'queries/AutopayFieldsFragment';
import PAYMENT_FIELDS from 'queries/PaymentFieldsFragment';

export const UPCOMING_PAYMENTS_QUERY = gql`
  query UpcomingPaymentsQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        ...PaymentFields
      }
    }
  }
  ${PAYMENT_FIELDS}
`;

export const MAKE_PAYMENT_QUERY = gql`
  query MakePaymentQuery($accountId: String!) {
    customer {
      id
    }
    account(accountId: $accountId) {
      id
      paymentInfo {
        minimumDue
        printDueDate
        nextStatementCloseDate
      }
      cardDetails {
        last4
        name
        last4
      }
      autopay {
        ...AutopayFields
      }
      statuses {
        isPastDue
        isBankrupt
        isPaymentPlanEligible
        isChargedOff
        pastDueStatus
      }
    }
  }
  ${AUTOPAY_FIELDS}
`;

export const GET_TRANSACTION_BY_ID = gql`
  query Payment($reference: String!, $accountId: String!) {
    payment(reference: $reference, accountId: $accountId) {
      id
      state
    }
  }
`;
