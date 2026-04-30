import Loading from '../../General/Loading';
import { gql, useQuery } from '@apollo/client';
import { useAccount } from '../../Auth/AccountContext';
import KatabatError from './KatabatError';
import { PaymentPlanQuery } from './types/paymentPlanQuery';
import PageWrapper from 'components/App/PageWrapper';

const PAYMENT_PLAN_QUERY = gql`
  query PaymentPlanQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      paymentPlanUrl
    }
  }
`;

/**
 * This component is used for redirecting a user who clicks on a katabat link
 * from external comms (e.g. emails) to the correct paymentPlanUrl
 */
const KatabatExternalRoute = () => {
  const { accountId } = useAccount();
  const { loading, error, data } = useQuery<PaymentPlanQuery>(
    PAYMENT_PLAN_QUERY,
    {
      variables: { accountId },
    },
  );

  if (loading) return <Loading />;

  if (error) {
    return <KatabatError />;
  }

  const paymentPlanUrl = data?.account?.paymentPlanUrl;
  if (!paymentPlanUrl) {
    return <KatabatError />;
  }

  window.location.href = paymentPlanUrl;
  return <Loading />;
};

const KatabatExternalRouteWithPageWrapper = () => (
  <PageWrapper>
    <KatabatExternalRoute />
  </PageWrapper>
);

export default KatabatExternalRouteWithPageWrapper;
