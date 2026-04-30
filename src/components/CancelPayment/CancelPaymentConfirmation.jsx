import React, { useState } from 'react';
import cx from 'classnames';
import { ErrorPanel } from '@missionlane/react-shared-ui-library';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import PaymentDisplay from 'components/MakePayment/PaymentDisplay';
import canCancelPayment from 'utils/treatments/canCancelPayment';
import FlowHeader from '../General/FlowHeader';
import FlowPageTitle from 'components/General/FlowPageTitle';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { PaymentConfirmationButtons } from 'components/MakePayment/PaymentConfirmationButtons';
import LoadingSpinner from 'components/General/LoadingSpinner';

const CancelPaymentConfirmation = ({ onCancelPayment, payment, nextStep }) => {
  const { showMulticardExperience } = useFlags();
  const [isCancellable, setIsCancellable] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const ensureCanStillCancel = () => {
    const cancellable = canCancelPayment(payment);
    setIsCancellable(cancellable);
    return cancellable;
  };

  const handleSubmit = async () => {
    if (!ensureCanStillCancel()) {
      return;
    }

    setIsSubmitting(true);

    onCancelPayment(payment.id)
      .then(({ data }) => {
        nextStep({
          payment: data?.cancelScheduledPayment,
          date: payment.date,
        });
      })
      .catch(() => {
        setIsSubmitting(false);
        setError('Cancellation unsuccessful, please try again later.');
      });
  };

  if (!payment) {
    return <GenericFallbackFull />;
  }

  if (isSubmitting) {
    return <LoadingSpinner />;
  }

  const { amount, date, fundingAccount } = payment;

  return (
    <div className="sans-serif lh-copy">
      {!showMulticardExperience && (
        <FlowHeader className="mb3" header="Cancel payment" />
      )}
      <div className="ph3 ph0-l mb6">
        <div className="w-40-l center">
          <FlowPageTitle>Review and confirm</FlowPageTitle>
          <PaymentDisplay
            amount={amount * -1}
            paymentDate={date}
            fundingAccount={fundingAccount}
            className="ml0 mv4"
          />
          <div
            className={cx(
              'f6 fw1 mb4',
              { 'light-ink': isCancellable },
              { 'dark-red': !isCancellable },
            )}
          >
            Payments can be canceled up until 11:59 p.m. ET one day before
            it&rsquo;s scheduled.
          </div>
          {error && <ErrorPanel className="mb4" errors={error} />}
          <PaymentConfirmationButtons
            onSubmit={handleSubmit}
            disabled={isSubmitting}
            text="Cancel Payment"
          />
        </div>
      </div>
    </div>
  );
};

export default CancelPaymentConfirmation;
