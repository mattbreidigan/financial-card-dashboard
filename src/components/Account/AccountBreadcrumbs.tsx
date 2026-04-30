import { gql } from '@apollo/client';
import { BreadcrumbsProps } from 'components/General/Breadcrumbs/Breadcrumbs';
import { HomeBreadcrumb } from 'components/General/Breadcrumbs/common';
import { Temp_MulticardBreadcrumbs } from 'components/General/Breadcrumbs/temp_MulticardBreadcrumbs';
import { formatCardLast4 } from 'utils/formatters';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import {
  GetAccountBreadcrumbsQuery,
  GetAccountBreadcrumbsQueryVariables,
} from './types/GetAccountBreadcrumbsQuery';

const GET_ACCOUNT_BREADCRUMBS_QUERY = gql`
  query GetAccountBreadcrumbsQuery($accountId: String!) {
    customer {
      accounts {
        id
      }
    }
    accountDetails(accountId: $accountId) {
      id
      name
      cardLast4
    }
  }
`;

export const AccountBreadcrumbs = ({
  items = [],
}: Partial<BreadcrumbsProps>) => {
  const { data, loading } = useAccountIdQuery<
    GetAccountBreadcrumbsQuery,
    GetAccountBreadcrumbsQueryVariables
  >(GET_ACCOUNT_BREADCRUMBS_QUERY);
  const { accountDetails, customer } = data || {};
  const { name, cardLast4 } = accountDetails || {};

  if (loading) return null;

  const formattedCardLast4 = formatCardLast4(cardLast4);
  const breadcrumbCardName = name || 'Visa';
  const breadcrumbCardLast4 = formattedCardLast4
    ? ` ${formattedCardLast4}`
    : '';

  const breadcrumbs = [
    {
      text: `${breadcrumbCardName}${breadcrumbCardLast4}`,
      link: items.length ? '../summary' : '',
    },
    ...items,
  ];

  // if a customer has more than one account, display the
  // Home page breadcrumb
  if (customer && customer?.accounts.length > 1) {
    breadcrumbs.unshift(HomeBreadcrumb);
  }

  return <Temp_MulticardBreadcrumbs items={breadcrumbs} />;
};
