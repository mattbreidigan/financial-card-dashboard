import { getUTC } from '@missionlane/js-utils';
import { DownloadIcon } from '@missionlane/react-shared-ui-library';
import { gql } from '@apollo/client';
import Loading from 'components/General/Loading';
import {
  StatementsQuery,
  StatementsQueryVariables,
} from './types/StatementsQuery';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { DefaultError } from 'components/ErrorBoundary/DefaultError';

export const STATEMENTS_QUERY = gql`
  query StatementsQuery($accountId: String!) {
    statementLinks(accountId: $accountId) {
      statements {
        id
        documentUrl
        date
      }
    }
  }
`;

interface StatementsModalBodyContentProps {
  statementLinks?: StatementsQuery['statementLinks'];
}

const Content = ({ statementLinks }: StatementsModalBodyContentProps) => {
  const statements = statementLinks?.statements || [];

  return (
    <ul className="list pa0 ma0">
      {statements.length ? (
        statements.map((statement) => (
          <li key={statement.id} className="pv3 bb b--ink-10 bw1">
            <a
              href={statement.documentUrl || ''} // @TODO is documentUrl actually nullable? If not, update types & remove fallback
              className="blue hover-indigo fw5 no-underline pointer flex justify-between link"
              target="_blank"
              rel="noreferrer"
            >
              {getUTC(statement.date).format('MMMM YYYY')}
              <DownloadIcon />
            </a>
          </li>
        ))
      ) : (
        <li className="pv3 bb b--tonalBlue6">
          You don&rsquo;t have any statements available
        </li>
      )}
    </ul>
  );
};

const StatementsModalBody = () => {
  const { data, loading, error } = useAccountIdQuery<
    StatementsQuery,
    StatementsQueryVariables
  >(STATEMENTS_QUERY);

  if (loading) {
    return <Loading />;
  }

  const errorMessage =
    'Sorry, we’re having trouble loading your statements, but our team is looking into it. Check back in a bit.';
  return (
    <div id="statements-modal-body">
      <h3>Statements (PDFs)</h3>
      {error ? (
        <div className="pv5">
          <DefaultError message={errorMessage} />
        </div>
      ) : (
        <Content statementLinks={data?.statementLinks} />
      )}
    </div>
  );
};

export default StatementsModalBody;
