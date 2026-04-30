import { useLocation } from 'react-router-dom';
import { FlowManager } from '@missionlane/react-shared-ui-library';
import PaymentConfirmation from './PaymentConfirmation';
import PaymentForm from './PaymentForm';
import PaymentSuccess from './PaymentSuccess';
import { useFlags } from 'launchdarkly-react-client-sdk';
import Bugsnag from '@bugsnag/js';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import {
  MakePaymentQuery,
  MakePaymentQueryVariables,
} from './gql/types/MakePaymentQuery';
import { useEffect } from 'react';
import { MakePaymentLocationState } from './types';
import { MAKE_PAYMENT_QUERY } from './gql/queries';

import './MakePayment.css';
import PageWrapper from 'components/App/PageWrapper';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';
import { Breadcrumb } from 'components/General/Breadcrumbs/Breadcrumb';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import { LoadingSpinnerPage } from 'components/General/LoadingSpinner';
import PaymentFormV2 from './PaymentFormV2';

const flowManagerDefaults = {
  data: {
    amount: 0,
    amountHelperText: '',
    amountId: null,
    cardName: '',
    customPaymentDate: null,
    last4: '',
    fundingAccount: null,
    paymentDate: null,
    paymentDateId: null,
    reference: null,
  },
  nextStep: () => undefined,
  previousStep: () => undefined,
};

interface Props {
  isDebitEligible?: boolean;
}

const MakePayment = ({ isDebitEligible }: Props) => {
  const { showPaymentsOutage, showMakePaymentV2 } = useFlags();
  const location = useLocation<MakePaymentLocationState>();

  const { data, loading } = useAccountIdQuery<
    MakePaymentQuery,
    MakePaymentQueryVariables
  >(MAKE_PAYMENT_QUERY);

  const { account } = data || {};
  const {
    id,
    paymentInfo,
    cardDetails,
    autopay = [],
    statuses,
  } = account || {};

  const breadcrumbs = buildPaymentBreadcrumbs(isDebitEligible);
  const pageTitle = useAccountPageTitle('Make a Payment');

  useEffect(() => {
    if (autopay.length > 1) {
      Bugsnag.notify(`Account ${id} has more than one autopay`);
    }
  }, [autopay.length]);

  if (loading) return <LoadingSpinnerPage />;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <BugsnagErrorBoundary FallbackComponent={GenericFallbackKard}>
        <div className="sans-serif lh-copy">
          <PaymentsBreadcrumbs items={breadcrumbs} />
          <FlowManager defaultData={location.state?.data}>
            {showMakePaymentV2 ? (
              <PaymentFormV2
                {...flowManagerDefaults}
                cardDetails={cardDetails}
                paymentInfo={paymentInfo}
                autopay={autopay[0]}
                loading={loading}
                showPaymentsOutage={showPaymentsOutage}
                statuses={statuses}
              />
            ) : (
              <PaymentForm
                {...flowManagerDefaults}
                cardDetails={cardDetails}
                paymentInfo={paymentInfo}
                autopay={autopay[0]}
                loading={loading}
                showPaymentsOutage={showPaymentsOutage}
              />
            )}
            <PaymentConfirmation {...flowManagerDefaults} />
            <PaymentSuccess {...flowManagerDefaults} />
          </FlowManager>
        </div>
      </BugsnagErrorBoundary>
    </PageWrapper>
  );
};

export default MakePayment;
export function buildPaymentBreadcrumbs(
  isDebitEligible?: boolean,
): Breadcrumb[] {
  let crumbs: Breadcrumb[] = [{ text: 'Make a payment' }];

  if (isDebitEligible) {
    crumbs.unshift({
      text: 'Payment method',
      link: '../payments/pay',
    });
  }

  return crumbs;
}
