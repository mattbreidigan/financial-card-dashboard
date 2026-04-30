import { useEffect } from 'react';
import * as Yup from 'yup';
import { Form, Formik, FormikErrors } from 'formik';
import { useLocation } from 'react-router-dom-v5-compat';
import dayjs, { Dayjs } from 'dayjs';
import { useQuery } from '@apollo/client';
import {
  ErrorPanel,
  Masonry as M,
  MasonryColumn as MC,
  MasonryPanel as MP,
} from '@missionlane/react-shared-ui-library';
import {
  NO_PAYMENT_AMOUNT,
  NO_PAYMENT_BANK,
  NO_PAYMENT_DATE,
} from 'utils/constants';
import PreviousLink from 'components/General/PreviousLink';
import { TrackService } from 'services';
import AccountPicker from '../BankAccount/AccountPicker/AccountPicker';
import PaymentAmount from './PaymentAmount';
import PaymentDate from './PaymentDate';
import ScheduledPayments from '../ScheduledPayments';
import PaymentSectionHeading from './PaymentSectionHeading';
import FlowHeader from '../General/FlowHeader';
import {
  MakePaymentQuery_account_autopay,
  MakePaymentQuery_account_cardDetails,
  MakePaymentQuery_account_paymentInfo,
} from './gql/types/MakePaymentQuery';
import { PaymentType } from 'graphql/globalTypes';
import {
  MakePaymentLocationState,
  MakePaymentPaymentDateId,
  MakePaymentPaymentType,
} from './types';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { UpcomingPaymentsQuery } from './types/UpcomingPaymentsQuery';
import { UPCOMING_PAYMENTS_QUERY } from './gql/queries';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';
import {
  FundingAccounts,
  FundingAccounts_fundingAccounts,
} from 'queries/types/FundingAccounts';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { PaymentConfirmationButtons } from './PaymentConfirmationButtons';
import LoadingSpinner from 'components/General/LoadingSpinner';

const PaymentErrors = ({ errors }: { errors: FormikErrors<FormValues> }) => {
  const mappedErrors = Object.keys(errors).map((errorKey) => errors[errorKey]);

  if (mappedErrors.length) {
    return (
      <MP className="mb4 tr pl8-l">
        <ErrorPanel errors={mappedErrors} className="dib w-100 tc" />
      </MP>
    );
  }

  return null;
};

const validationSchema = Yup.object().shape({
  amount: Yup.number()
    .nullable()
    .required(NO_PAYMENT_AMOUNT)
    .moreThan(0, NO_PAYMENT_AMOUNT),
  paymentDate: Yup.string().nullable().required(NO_PAYMENT_DATE),
  fundingAccount: Yup.object().nullable().required(NO_PAYMENT_BANK),
});

interface FormValues {
  amount: number;
  amountId: MakePaymentPaymentType;
  customPaymentDate: string | null;
  fundingAccount: FundingAccounts_fundingAccounts | null;
  paymentDateId: MakePaymentPaymentDateId;
  paymentDate: string | null;
}

interface Props extends MakePaymentLocationState {
  showPaymentsOutage?: boolean;
  cardDetails?: MakePaymentQuery_account_cardDetails;
  paymentInfo?: MakePaymentQuery_account_paymentInfo;
  loading: boolean;
  autopay?: MakePaymentQuery_account_autopay;
}

const FundingAccountsError = () => {
  return (
    <GenericFallbackFull>
      <p className="lh-copy mb0">
        Sorry we're having trouble retrieving your payment methods, but our team
        is looking into it. Check back in a bit.
      </p>
    </GenericFallbackFull>
  );
};

const PaymentForm = ({
  data,
  showPaymentsOutage,
  loading,
  paymentInfo,
  autopay,
  nextStep,
  cardDetails,
}: Props) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { showMulticardExperience } = useFlags();
  const location = useLocation();
  const {
    data: upcomingPaymentsQueryData,
    loading: upcomingPaymentsQueryLoading,
    error: upcomingPaymentsQueryError,
  } = useAccountIdQuery<UpcomingPaymentsQuery>(UPCOMING_PAYMENTS_QUERY);
  const {
    data: fundingAccountsQueryData,
    loading: fundingAccountsQueryLoading,
    error: fundingAccountsQueryError,
  } = useQuery<FundingAccounts>(ACH_FUNDING_ACCOUNTS_QUERY);

  const { upcomingPayments } = upcomingPaymentsQueryData?.account || {};
  const upcomingPaymentsError =
    !upcomingPayments || !!upcomingPaymentsQueryError;
  const { fundingAccounts } = fundingAccountsQueryData || {};
  const fundingAccountsError = !fundingAccounts || fundingAccountsQueryError;

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Payment Form', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  function onSubmit(values: FormValues) {
    nextStep({
      amount: values.amount,
      amountHelperText: data.amountHelperText || '',
      amountId: values.amountId,
      cardName: cardDetails?.name,
      customPaymentDate: values.customPaymentDate,
      last4: cardDetails?.last4,
      fundingAccount: values.fundingAccount,
      paymentDate: values.paymentDate,
      paymentDateId: values.paymentDateId,
    });
  }

  const isLoading =
    loading || upcomingPaymentsQueryLoading || fundingAccountsQueryLoading;

  if (isLoading) return <LoadingSpinner />;
  if (fundingAccountsError) return <FundingAccountsError />;

  return (
    <div className="bg-white nb6 ph3 pb7 ph0-l mt4">
      {!showMulticardExperience && (
        <FlowHeader
          className="pb5"
          header="Make a payment"
          linkComponent={<PreviousLink />}
        />
      )}
      <Formik
        initialValues={{
          amount: data.amount || 0,
          amountId: data.amountId || null,
          customPaymentDate: data.customPaymentDate || null,
          fundingAccount:
            data.fundingAccount ||
            (fundingAccounts || []).find(
              (account: FundingAccounts_fundingAccounts) => account.isDefault,
            ) ||
            null,
          paymentDateId: data.paymentDateId,
          paymentDate: data.paymentDate,
        }}
        onSubmit={onSubmit}
        validationSchema={validationSchema}
      >
        {({ errors, values, setFieldValue, isValid, handleSubmit }) => (
          <Form>
            <M className="pb6 ph3 ph0-l" reverse>
              <MC className="pt0 pt2-l pl4-l w-30-ns">
                <ScheduledPayments
                  autopay={autopay}
                  upcomingPayments={upcomingPayments}
                />
              </MC>
              <MC className="w-60-l pr5-l">
                <MP className="flex-l">
                  <PaymentSectionHeading className="flex-auto-l tr-l mr3 mt3">
                    Select payment amount
                  </PaymentSectionHeading>
                  <PaymentAmount
                    paymentInfo={
                      paymentInfo ||
                      ({} as MakePaymentQuery_account_paymentInfo)
                    }
                    upcomingPayments={upcomingPayments}
                    className="w-60-l mb3"
                    amount={values.amount}
                    onChange={(
                      amountId: PaymentType,
                      amount: number | null,
                    ) => {
                      setFieldValue('amountId', amountId);
                      setFieldValue('amount', amount);
                    }}
                    selected={values.amountId}
                  />
                </MP>
                <MP className="flex-l">
                  <PaymentSectionHeading className="flex-auto-l tr-ns mr3">
                    Pay on
                  </PaymentSectionHeading>
                  <PaymentDate
                    showWarning={
                      !upcomingPaymentsQueryLoading && !!upcomingPaymentsError
                    }
                    amountType={values.amountId}
                    paymentInfo={
                      paymentInfo ||
                      ({} as MakePaymentQuery_account_paymentInfo)
                    }
                    upcomingPayments={upcomingPayments}
                    className="w-60-l mb3"
                    customPaymentDate={values.customPaymentDate}
                    immediatePaymentDate={getEarliestPaymentDate(
                      showPaymentsOutage,
                    ).format('YYYY-MM-DD')}
                    onChange={(
                      paymentDateId: FormValues['paymentDateId'],
                      paymentDate: string | null,
                    ) => {
                      setFieldValue('paymentDateId', paymentDateId);
                      setFieldValue('paymentDate', paymentDate);
                    }}
                    onCustomDateChange={(date: string) =>
                      setFieldValue('customPaymentDate', date)
                    }
                    selected={values.paymentDateId}
                    showPaymentsOutage={showPaymentsOutage}
                  />
                </MP>
                <MP className="flex-l">
                  <PaymentSectionHeading className="flex-auto-l tr-ns mr3">
                    Pay from
                  </PaymentSectionHeading>
                  <AccountPicker
                    className="w-60-l mb4"
                    onChange={(fundingAccount) =>
                      setFieldValue('fundingAccount', fundingAccount)
                    }
                    fundingAccounts={fundingAccounts || []}
                    selected={values.fundingAccount}
                    linkState={{
                      text: 'Back to make a payment',
                      referrer: location.pathname,
                      prevState: {
                        ...location.state,
                        data: {
                          ...values,
                          amountHelperText: data.amountHelperText || '',
                        },
                      },
                    }}
                  />
                </MP>
                <PaymentErrors errors={errors} />
                <MP>
                  <PaymentConfirmationButtons
                    onSubmit={handleSubmit}
                    disabled={!isValid}
                    text="Review payment"
                  />
                </MP>
              </MC>
            </M>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default PaymentForm;

function getEarliestPaymentDate(showPaymentsOutage?: boolean): Dayjs {
  if (showPaymentsOutage) {
    return dayjs().add(1, 'day');
  }
  return dayjs();
}
