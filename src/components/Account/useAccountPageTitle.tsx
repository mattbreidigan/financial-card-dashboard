import { gql } from '@apollo/client';
import { Title } from 'components/TitleBar/TitleBar';
import { formatCardLast4 } from 'utils/formatters';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import {
  GetAccountPageTitleQuery,
  GetAccountPageTitleQueryVariables,
} from './types/GetAccountPageTitleQuery';

const GET_ACCOUNT_PAGE_TITLE_QUERY = gql`
  query GetAccountPageTitleQuery($accountId: String!) {
    accountDetails(accountId: $accountId) {
      id
      cardLast4
    }
  }
`;

export const useAccountPageTitle = (pageName: string): Title => {
  const { data } = useAccountIdQuery<
    GetAccountPageTitleQuery,
    GetAccountPageTitleQueryVariables
  >(GET_ACCOUNT_PAGE_TITLE_QUERY);

  return {
    primaryText: pageName,
    secondaryText: formatCardLast4(data?.accountDetails?.cardLast4),
  };
};
