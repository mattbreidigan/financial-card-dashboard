import { LoadingPage } from 'components/General/Loading';
import { FlowManager } from '@missionlane/react-shared-ui-library';
import CancelAutoPaySuccess from './CancelAutoPaySuccess';
import CancelAutoPayConfirmation from './CancelAutoPayConfirmation';
import { gql } from '@apollo/client';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import PageWrapper from 'components/App/PageWrapper';
import { formatCardLast4 } from 'utils/formatters';
import { CancelAutopayData } from './types/CancelAutopayData';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';

const CANCEL_AUTOPAY_DATA = gql`
  query CancelAutopayData($accountId: String!) {
    account(accountId: $accountId) {
      id
      autopay {
        id
        amount
        paymentType
        dayOfMonth
        nextPaymentDate
        fundingAccount {
          id
          bankName
          numberLast4
        }
      }
      cardDetails {
        last4
      }
    }
  }
`;

/**
 * @deprecated these are necessary to make ts happy but should
 * be removed when we kill FlowManager
 */
const flowManagerDefaults = {
  data: {
    id: undefined,
    amount: undefined,
    paymentType: undefined,
    dayOfMonth: undefined,
    fundingAccount: undefined,
  },
  nextStep: () => undefined,
  previousStep: () => undefined,
};

const CancelAutoPay = () => {
  const { showMulticardExperience } = useFlags();
  const { data, error, loading } =
    useAccountIdQuery<CancelAutopayData>(CANCEL_AUTOPAY_DATA);

  if (loading) return <LoadingPage />;

  if (error) {
    return <GenericFallbackFullPage />;
  }

  const autopay = data?.account?.autopay[0];

  const pageTitle = showMulticardExperience
    ? {
        primaryText: 'Cancel autopay',
        secondaryText: formatCardLast4(data?.account?.cardDetails.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <PaymentsBreadcrumbs items={[{ text: 'Cancel autopay' }]} />
      <div className="sans-serif lh-copy">
        <FlowManager>
          <CancelAutoPayConfirmation
            {...flowManagerDefaults}
            autopay={autopay}
          />
          <CancelAutoPaySuccess {...flowManagerDefaults} />
        </FlowManager>
      </div>
    </PageWrapper>
  );
};

export default CancelAutoPay;
