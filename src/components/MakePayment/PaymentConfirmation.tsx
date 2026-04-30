import { useContext, useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { v4 as uuidv4 } from 'uuid';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import PreviousLink from 'components/General/PreviousLink';
import { TrackService } from 'services';
import PaymentDisplay from './PaymentDisplay';
import FlowHeader from '../General/FlowHeader';
import { ApolloError, useMutation } from '@apollo/client';
import { AccountType, Source, TransactionMethod } from 'graphql/globalTypes';
import { MakePaymentLocationState, PaymentDateId } from './types';
import { MakeImmediatePaymentMutation } from './types/MakeImmediatePaymentMutation';
import { SchedulePaymentMutation } from './types/SchedulePaymentMutation';
import FlowPageTitle from 'components/General/FlowPageTitle';
import { MAKE_IMMEDIATE_PAYMENT, SCHEDULE_PAYMENT } from './gql/mutations';
import { UPCOMING_PAYMENTS_QUERY } from './gql/queries';
import {
  PaymentMessage,
  SameDayPaymentMessage,
  ScheduledPaymentMessage,
} from './PaymentMessage';
import Bugsnag from '@bugsnag/browser';
import { Notification } from '@missionlane/compass-ui';
import { EditPaymentLink } from 'components/Payments/EditPaymentLink';
import { AccountInformationContext } from 'components/AccountInformation/AccountInformationProvider';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { PaymentConfirmationButtons } from './PaymentConfirmationButtons';
import LoadingSpinner from 'components/General/LoadingSpinner';

dayjs.extend(isSameOrAfter);

type Props = MakePaymentLocationState;

const PaymentConfirmation = ({
  previousStep,
  nextStep,
  data: flowManagerData,
}: Props) => {
  const { showMulticardExperience } = useFlags();
  const { accountId, customerId } = useCustomerAndAccountIdentifiers();
  const {
    amount,
    last4,
    fundingAccount,
    amountId,
    paymentDate,
    paymentDateId,
  } = flowManagerData;
  const [disabled, setDisabled] = useState<boolean>(false);
  const [paymentsError, setPaymentsError] = useState<ApolloError>();
  const { enableRefresh } = useContext(AccountInformationContext);
  const isImmediatePayment = paymentDateId === PaymentDateId.immediately;
  const selectedFundingAccount = fundingAccount!; // funding account is required in the previous step
  const formattedPaymentDate = dayjs(paymentDate).format('YYYY-MM-DD');
  const idempotencyKey = uuidv4();

  const [makePayment, { error: immediatePaymentError }] =
    useMutation<MakeImmediatePaymentMutation>(MAKE_IMMEDIATE_PAYMENT, {
      variables: {
        accountId,
        amount,
        fundingAccountId: selectedFundingAccount.id,
        idempotencyKey,
        txMethod: TransactionMethod.ACH,
        source: Source.WEB,
      },
      refetchQueries: [
        { query: UPCOMING_PAYMENTS_QUERY, variables: { accountId } },
      ],
      onCompleted: () => enableRefresh?.(),
    });

  const [createScheduledPayment, { error: scheduledPaymentError }] =
    useMutation<SchedulePaymentMutation>(SCHEDULE_PAYMENT, {
      variables: {
        accountId,
        source: Source.WEB,
        fundingAccountId: selectedFundingAccount.id,
        paymentType: amountId,
        accountType: AccountType.CREDIT_CARD,
        amount,
        paymentDate: formattedPaymentDate,
      },
      refetchQueries: [
        { query: UPCOMING_PAYMENTS_QUERY, variables: { accountId } },
      ],
    });

  useEffect(() => {
    if (customerId) {
      TrackService.page('Payment Confirmation', { customerId, accountId });
    }
  }, [customerId]);

  useEffect(() => {
    const error = immediatePaymentError || scheduledPaymentError;
    if (error) {
      error.message =
        "Sorry, we're having some tech trouble. Please try again.";
      setPaymentsError(error);
    }
  }, [immediatePaymentError, scheduledPaymentError]);

  const handleSubmit = async () => {
    setDisabled(true);
    try {
      if (isImmediatePayment) {
        await makeImmediatePayment();
      } else {
        await makeScheduledPayment();
      }
    } catch (error) {
      if (error instanceof Error) {
        Bugsnag.notify(error);
      }
      setDisabled(false);
    }
  };

  const makeImmediatePayment = async () => {
    const paymentResponse = await makePayment();
    if (paymentResponse.data) {
      nextStep({
        ...flowManagerData,
        reference: paymentResponse.data.makePayment.reference,
        paymentDate: paymentResponse.data.makePayment.date,
      });
    }
  };

  const makeScheduledPayment = async () => {
    const paymentResponse = await createScheduledPayment();
    if (paymentResponse.data) {
      nextStep({
        ...flowManagerData,
        reference: paymentResponse.data.createScheduledPayment.confirmationId,
        paymentDate: paymentDate,
      });
    }
  };

  const handleEdit = () => previousStep(flowManagerData);

  if (disabled) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          className="mb4"
          header="Review &amp; Submit"
          linkComponent={
            <PreviousLink linkOnClick={handleEdit} text="Edit your payment" />
          }
        />
      )}
      <div className="ph3 pb5 ph0-l">
        <div className="w-40-l center">
          <FlowPageTitle>Payment Details</FlowPageTitle>
          <PaymentDisplay
            amount={amount}
            fundingAccount={selectedFundingAccount}
            isImmediate={isImmediatePayment}
            paymentDate={paymentDate}
            className="ml0 mv4"
          />
          <div className="mb5 nt2 ml4">
            <EditPaymentLink onClick={handleEdit} />
          </div>
          <PaymentMessage cardLast4={last4 || ''}>
            {isImmediatePayment ? (
              <SameDayPaymentMessage />
            ) : (
              <ScheduledPaymentMessage paymentDate={paymentDate} />
            )}
          </PaymentMessage>
          {paymentsError && (
            <div className="mb4">
              <Notification variant="inline" level="error">
                {paymentsError.message}
              </Notification>
            </div>
          )}
          <PaymentConfirmationButtons
            text={isImmediatePayment ? 'Submit Payment' : 'Schedule Payment'}
            onSubmit={handleSubmit}
            disabled={disabled}
          />
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
