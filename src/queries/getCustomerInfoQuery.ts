import { gql } from '@apollo/client';
import { ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT } from 'components/AccountDetailsPage/fragments';

export const getCustomerInfo = gql`
  query GetAddressInformation {
    customer {
      id
      ...AccountSummaryCardholderInfoFragment
    }
  }
  ${ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT}
`;
