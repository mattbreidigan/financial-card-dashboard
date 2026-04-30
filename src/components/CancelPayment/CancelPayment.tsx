import { FlowManager } from '@missionlane/react-shared-ui-library';
import CancelPaymentConfirmation from './CancelPaymentConfirmation';
import CancelPaymentSuccess from './CancelPaymentSuccess';
import { gql, useMutation } from '@apollo/client';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import { useAccount } from 'components/Auth/AccountContext';
import PAYMENT_FIELDS from 'queries/PaymentFieldsFragment';
import { useParams } from 'react-router-dom-v5-compat';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { UPCOMING_PAYMENTS_QUERY } from 'components/MakePayment/gql/queries';
import PageWrapper from 'components/App/PageWrapper';
import { CancelPaymentQuery } from './types/CancelPaymentQuery';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { formatCardLast4 } from 'utils/formatters';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';
import { LoadingSpinnerPage } from 'components/General/LoadingSpinner';

export const CANCEL_PAYMENT_QUERY = gql`
  query CancelPaymentQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      upcomingPayments {
        ...PaymentFields
      }
      cardDetails {
        last4
      }
    }
  }
  ${PAYMENT_FIELDS}
`;

export const CANCEL_SCHEDULED_PAYMENT = gql`
  mutation CancelScheduledPayment($scheduleId: String!) {
    cancelScheduledPayment(scheduleId: $scheduleId) {
      amount
      id
      fundingAccount {
        id
        bankName
        numberLast4
      }
      nextPaymentDate
    }
  }
`;

const CancelPayment = () => {
  const { showMulticardExperience } = useFlags();
  const { accountId } = useAccount();
  const { id } = useParams<{ id?: string }>();
  const { data, error, loading } =
    useAccountIdQuery<CancelPaymentQuery>(CANCEL_PAYMENT_QUERY);

  const [cancelScheduledPayment] = useMutation(CANCEL_SCHEDULED_PAYMENT, {
    variables: { scheduleId: id },
    refetchQueries: [
      { query: UPCOMING_PAYMENTS_QUERY, variables: { accountId } },
    ],
  });

  /**
   * @deprecated this is needed to make ts happy but should be removed
   * when we kill FlowManager
   */
  const flowManagerDefaults = {
    data: {
      payment: {
        id: undefined,
        amount: undefined,
        fundingAccount: undefined,
      },
    },
    nextStep: () => undefined,
    previousStep: () => undefined,
  };

  if (loading) return <LoadingSpinnerPage />;

  if (error) return <GenericFallbackFullPage />;

  const { account } = data || {};

  const payment = account?.upcomingPayments.find((up) => up.id === id);

  const pageTitle = showMulticardExperience
    ? {
        primaryText: 'Cancel payment',
        secondaryText: formatCardLast4(account?.cardDetails.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <div className="sans-serif lh-copy">
        <PaymentsBreadcrumbs items={[{ text: 'Cancel Payment' }]} />
        <FlowManager>
          <CancelPaymentConfirmation
            {...flowManagerDefaults}
            onCancelPayment={cancelScheduledPayment}
            payment={payment}
          />
          <CancelPaymentSuccess {...flowManagerDefaults} />
        </FlowManager>
      </div>
    </PageWrapper>
  );
};

export default CancelPayment;
