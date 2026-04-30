import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { getET } from '@missionlane/js-utils';
import { useEffect } from 'react';
import PreviousLink from 'components/General/PreviousLink';
import { TrackService } from 'services';
import PaymentDisplay from './PaymentDisplay';
import FlowHeader from '../General/FlowHeader';
import { MakePaymentStepData } from './types';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

import { PaymentsSuccessButtons } from './PaymentsSuccessButtons';
interface Props {
  data: MakePaymentStepData;
}

const PaymentSuccess = ({
  data: { amount, paymentDate, fundingAccount, reference },
}: Props) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const isSameDayPayment = getET().isSame(paymentDate, 'day');

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Payment Success', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          className="mb4"
          header={isSameDayPayment ? 'Payment Sent' : 'Payment Scheduled'}
          linkComponent={<PreviousLink />}
        />
      )}
      <div className="ph3 pb5 ph0-l">
        <div className="w-40-l center">
          <h4>
            <FontAwesomeIcon icon={faCheckCircle} className="green mr2" />{' '}
            <strong>{isSameDayPayment ? 'Done!' : "You're all set!"}</strong>
          </h4>
          {isSameDayPayment ? (
            <div className="ink mv4">
              <strong> You&apos;ve made your payment. </strong>
              Keep an eye out for a payment labeled
              <strong> &ldquo;Mission Lane Visa&rdquo; </strong>
              on your bank statement.
            </div>
          ) : (
            <div className="ink mv4">
              Once your payment has been processed, a payment labeled
              <strong> &ldquo;Mission Lane Visa&rdquo; </strong>
              will be on your bank statement.
            </div>
          )}
          <div className="ink mv4">
            We&apos;ve sent you a confirmation email with the details of your{' '}
            {!isSameDayPayment && 'scheduled'} payment.
            {reference && (
              <span>
                <strong> Your confirmation number is {reference}.</strong>
              </span>
            )}
          </div>
          <h3 className="fw7 ink f4">
            <strong>Payment Details</strong>
          </h3>
          <PaymentDisplay
            amount={amount}
            fundingAccount={
              // funding account shouldn't ever be undefined here, but FlowManager makes it difficult to type correctly
              fundingAccount || ({} as FundingAccounts_fundingAccounts)
            }
            isImmediate={isSameDayPayment}
            paymentDate={paymentDate}
            className="ml0 mv4"
          />
          <PaymentsSuccessButtons />
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
