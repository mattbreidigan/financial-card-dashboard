import React from 'react';
import FlowHeader from '../General/FlowHeader';
import PreviousLink from '../General/PreviousLink';
import { PaymentMethod } from './types';
import PaymentMethodOptions from './PaymentMethodOptions';
import PageWrapper from 'components/App/PageWrapper';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { ResponsiveKard } from 'components/General/ResponsiveKard/ResponsiveKard';

export enum PaymentMethodName {
  ACH = 'ACH',
  DEBIT_CARD = 'DEBIT_CARD',
}

const paymentMethods: PaymentMethod[] = [
  {
    name: PaymentMethodName.ACH,
    url: 'pay/make-ach-payment',
    icon: <i className="far fa-university" />,
    iconName: 'bank',
    blurb: 'Make one-time, recurring or scheduled payments.',
    title: 'Bank Account',
  },
  {
    name: PaymentMethodName.DEBIT_CARD,
    url: 'pay/make-card-payment',
    icon: <i className="far fa-credit-card-front" />,
    iconName: 'creditCard',
    blurb: 'Use for one-time payments only.',
    title: 'Debit Card',
  },
];

const Pay: React.FC = () => {
  const { showMulticardExperience } = useFlags();
  const pageTitle = useAccountPageTitle('Make a Payment');

  return (
    <PageWrapper pageTitle={pageTitle}>
      <PaymentsBreadcrumbs items={[{ text: 'Payment method' }]} />
      <FlowHeader
        header=""
        linkComponent={!showMulticardExperience && <PreviousLink />}
      />
      <div className="flex justify-center">
        <ResponsiveKard
          header="How'd you like to pay?"
          className="mw7 flex-auto"
        >
          <PaymentMethodOptions availableMethods={paymentMethods} />
        </ResponsiveKard>
      </div>
    </PageWrapper>
  );
};

export default Pay;
