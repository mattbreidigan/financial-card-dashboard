import { gql, useQuery } from '@apollo/client';
import { InitializeCustomerQuery } from './types/InitializeCustomerQuery';
import { LoadingPage } from 'components/General/Loading';
import { notifyOfMultipleAccounts } from 'components/Auth/AccountContext';

const query = gql`
  query InitializeCustomerQuery {
    # warms up redis cache in orchestrator and returns the list of customer accounts
    initialize {
      id
    }
  }
`;

interface Props {
  children: (accountId?: string) => JSX.Element;
}

/**
 * CustomerInitializer calls the initialize() query to warm up the cc-api-orc cache
 *
 * It renders a loader until the query is complete to prevent any other queries from
 * being called.
 *
 * Uses the render props pattern to return children as a function with accountId as an argument
 */
const CustomerInitializer = ({ children }: Props) => {
  const { data, loading } = useQuery<InitializeCustomerQuery>(query, {
    onCompleted: checkForMultipleAccounts,
  });

  function checkForMultipleAccounts({
    initialize: accounts,
  }: InitializeCustomerQuery) {
    if (accounts.length > 1) notifyOfMultipleAccounts();
  }

  if (loading) {
    return <LoadingPage />;
  }

  return children(data?.initialize?.[0]?.id);
};

export default CustomerInitializer;
