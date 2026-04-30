import {
  FieldName,
  IBankCardDetails,
  isSubmitCardPaymentFailure,
  isSubmitCardPaymentSuccess,
  SubmitCardPaymentResponse,
} from 'components/BankCardDetails/types';
import PreviousLink from 'components/General/PreviousLink';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import { PaymentType, Source } from 'graphql/globalTypes';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import FlowHeader from '../../General/FlowHeader';
import {
  MAKE_PAYMENT_QUERY,
  UPCOMING_PAYMENTS_QUERY,
  GET_TRANSACTION_BY_ID,
} from '../gql/queries';
import { MakePaymentPaymentType } from '../types';
import './payWithCard.css';
import { MakePaymentQuery } from '../gql/types/MakePaymentQuery';
import { MAKE_DEBIT_CARD_PAYMENT } from '../gql/mutations';
import { PaymentInput } from './PaymentInput';
import { UpcomingPaymentsQuery } from '../types/UpcomingPaymentsQuery';
import { FormValues } from '../../SecureForm';
import {
  AUTH_CARD_PAYMENT,
  CARD_PAYMENT_SUCCESS,
  CardPaymentState,
  CONFIRM_PAYMENT_AUTH,
  INPUT_CARD_DETAILS,
  PayWithCardState,
  REVIEW_CARD_PAYMENT,
  SUBMIT_CARD_PAYMENT,
  toDashOnBack,
  toPrevStateOnBack,
  CARD_PAYMENT_FAILED,
} from './types';
import { PaymentReview } from './PaymentReview';
import ThreeDSAuth from './ThreeDSAuth';
import { PaymentResult } from './PaymentResult';
import { PaymentMethodName } from '../../Pay/Pay';
import SubmittingPayment from './SubmittingPayment';
import PageWrapper from 'components/App/PageWrapper';
import { useLazyQuery } from '@apollo/client';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';
import { buildPaymentBreadcrumbs } from '../MakePayment';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useAccountPageTitle } from 'components/Account/useAccountPageTitle';
import { LoadingSpinnerPage } from 'components/General/LoadingSpinner';

const PayWithCard: React.FC = () => {
  const { showMulticardExperience } = useFlags();
  const { data: makePaymentData, loading: makePaymentLoading } =
    useAccountIdQuery<MakePaymentQuery>(MAKE_PAYMENT_QUERY);

  const { data: upcomingPaymentsData, loading: upcomingPaymentsLoading } =
    useAccountIdQuery<UpcomingPaymentsQuery>(UPCOMING_PAYMENTS_QUERY);

  const [paymentType, setPaymentType] = useState<MakePaymentPaymentType | null>(
    null,
  );
  const [amount, setAmount] = useState<number>(0);
  const [pollTimeOut, setPollTimeOut] = useState<boolean>(false);
  const [response, setResponse] = useState<SubmitCardPaymentResponse>();
  const [transactionID, setTransactionID] = useState<String>('');
  const [threeDSredirect, setThreeDSRedirect] = useState<string>('');
  const failed3dsPayment = { status: 200, errors: ['ERROR'] };

  const breadcrumbs = buildPaymentBreadcrumbs(true);
  const pageTitle = useAccountPageTitle('Make a Payment');

  const [, { data: transaction, startPolling, stopPolling }] = useLazyQuery(
    GET_TRANSACTION_BY_ID,
    {
      variables: {
        reference: transactionID,
        accountId: makePaymentData?.account?.id,
      },
      returnPartialData: true,
      fetchPolicy: 'cache-and-network',
    },
  );

  const [payWithCardState, setPayWithCardState] =
    useState<PayWithCardState>(INPUT_CARD_DETAILS);

  useEffect(() => {
    if (!!response && isSubmitCardPaymentSuccess(response) && !!response.id) {
      setTransactionID(response.id);
    }
  }, [response]);

  useEffect(() => {
    if (payWithCardState.state == CardPaymentState.CONFIRM_PAYMENT_AUTH) {
      setResponse(failed3dsPayment);
      setPayWithCardState(CARD_PAYMENT_FAILED);
    }
  }, [pollTimeOut]);

  const timeOut = () => {
    setPollTimeOut(true);
  };

  useEffect(() => {
    if (payWithCardState.state == CardPaymentState.CONFIRM_PAYMENT_AUTH) {
      startPolling(1000);
      setTimeout(() => {
        timeOut();
      }, 10000);

      if (
        !!transaction &&
        transaction.payment.state !== 'INCOMPLETE' &&
        transaction.payment.state !== 'PENDING'
      ) {
        stopPolling();
        if (transaction.payment.state === 'SUBMITTED') {
          setPayWithCardState(CARD_PAYMENT_SUCCESS);
        } else {
          setResponse(failed3dsPayment);
          setPayWithCardState(CARD_PAYMENT_FAILED);
        }
      }
    }
  }, [payWithCardState, transaction]);

  useEffect(() => {
    if (
      !!response &&
      isSubmitCardPaymentSuccess(response) &&
      !!response.redirectURL
    ) {
      setThreeDSRedirect(response.redirectURL);
      setPayWithCardState(AUTH_CARD_PAYMENT);
      setTransactionID(response.id);
    } else if (!!response && isSubmitCardPaymentFailure(response)) {
      setPayWithCardState(CARD_PAYMENT_FAILED);
    } else if (!!response && isSubmitCardPaymentSuccess(response)) {
      setPayWithCardState(CARD_PAYMENT_SUCCESS);
    }
  }, [response]);

  const bankCardFormRef = useRef<IBankCardDetails>(null);
  const onComplete = useCallback((resp: SubmitCardPaymentResponse) => {
    setResponse(resp);
  }, []);

  const setReviewingAndDiscardResponse = () => {
    if (payWithCardState.state !== CardPaymentState.REVIEW_CARD_PAYMENT) {
      setResponse(undefined);
      setThreeDSRedirect('');
    }
    setPayWithCardState(REVIEW_CARD_PAYMENT);
  };

  if (makePaymentLoading || upcomingPaymentsLoading) {
    return <LoadingSpinnerPage />;
  }

  const {
    id: accountId,
    cardDetails,
    paymentInfo,
    autopay = [],
    statuses,
  } = makePaymentData?.account || {};

  const last4 = cardDetails?.last4;

  const upcomingPayments = upcomingPaymentsData?.account?.upcomingPayments;

  function setAmountData(pType: PaymentType, amt: number | null) {
    setPaymentType(pType);
    setAmount(amt || 0);
  }

  function handleSubmit() {
    if (!accountId || !bankCardFormRef.current) {
      throw new Error(
        `Could not submit payment for accountId=${accountId}. ${
          !bankCardFormRef.current && 'Card submission form was not loaded.'
        }`,
      );
    }

    if (payWithCardState.state == CardPaymentState.REVIEW_CARD_PAYMENT) {
      setPayWithCardState(SUBMIT_CARD_PAYMENT);
      bankCardFormRef.current.submitCardPayment(cardData, onComplete);
    } else {
      setPayWithCardState(INPUT_CARD_DETAILS);
    }
  }

  const on3DSComplete = () => {
    setPayWithCardState(CONFIRM_PAYMENT_AUTH);
    setThreeDSRedirect('');
  };

  const cardData = (values: FormValues) => ({
    query: MAKE_DEBIT_CARD_PAYMENT,
    variables: {
      accountId,
      amount,
      source: Source.WEB,
      aliasedHolderName: values[FieldName.HolderName],
      aliasedCardNumber: values[FieldName.CardNumber],
      aliasedExpiration: values[FieldName.Expiration],
      aliasedPostalCode: values[FieldName.PostalCode],
      aliasedSecurityCode: values[FieldName.SecurityCode],
    },
  });

  if (!accountId || !paymentInfo) {
    return <GenericFallbackFullPage />;
  }

  const renderPrevLink = () =>
    toDashOnBack(payWithCardState) ? (
      <PreviousLink />
    ) : toPrevStateOnBack(payWithCardState) ? (
      <PreviousLink
        text={payWithCardState.prevLinkText}
        linkOnClick={() => {
          if (payWithCardState.prevState) {
            setPayWithCardState(payWithCardState.prevState);
          }
        }}
      />
    ) : undefined;

  const renderPayWithCard = (state: CardPaymentState) => {
    const paymentInputDisplay =
      state === CardPaymentState.INPUT_CARD_DETAILS ? '' : 'hidden';
    const paymentReviewDisplay =
      state === CardPaymentState.REVIEW_CARD_PAYMENT ||
      state === CardPaymentState.CARD_PAYMENT_FAILED
        ? ''
        : 'hidden';
    const submitPaymentDisplay =
      state === CardPaymentState.SUBMIT_CARD_PAYMENT ||
      state === CardPaymentState.CONFIRM_PAYMENT_AUTH
        ? ''
        : 'hidden';
    const authCardPaymentDisplay =
      state == CardPaymentState.AUTH_CARD_PAYMENT ? '' : 'hidden';

    const paymentResultDisplay =
      state === CardPaymentState.CARD_PAYMENT_SUCCESS ? '' : 'hidden';

    return (
      <div>
        <div className={paymentInputDisplay}>
          <PaymentInput
            setReviewing={setReviewingAndDiscardResponse}
            paymentInfo={paymentInfo}
            upcomingPayments={upcomingPayments}
            autopay={autopay}
            amount={amount}
            paymentType={paymentType}
            setAmountData={setAmountData}
            bankCardFormRef={bankCardFormRef}
            statuses={statuses}
          />
        </div>
        <div className={paymentReviewDisplay}>
          <PaymentReview
            acctLast4={last4 || undefined}
            amount={amount}
            handleSubmit={handleSubmit}
            submissionError={!!response && isSubmitCardPaymentFailure(response)}
          />
        </div>
        <div className={submitPaymentDisplay}>
          <SubmittingPayment />
        </div>
        <div className={authCardPaymentDisplay}>
          <ThreeDSAuth
            redirectUrl={threeDSredirect}
            onComplete={on3DSComplete}
          />
        </div>
        <div className={paymentResultDisplay}>
          {!!response ? (
            <PaymentResult
              response={response}
              paymentMethodName={PaymentMethodName.DEBIT_CARD}
            />
          ) : (
            <GenericFallbackFullPage />
          )}
        </div>
      </div>
    );
  };

  return (
    <PageWrapper pageTitle={pageTitle}>
      <div className="PayWithCard">
        {!showMulticardExperience && (
          <FlowHeader header="" linkComponent={renderPrevLink()} />
        )}
        <PaymentsBreadcrumbs items={breadcrumbs} />
        {renderPayWithCard(payWithCardState.state)}
      </div>
    </PageWrapper>
  );
};

export default PayWithCard;
