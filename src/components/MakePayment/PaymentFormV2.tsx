import { useEffect } from 'react';
import * as Yup from 'yup';
import { Form, Formik, FormikErrors } from 'formik';
import { useLocation } from 'react-router-dom-v5-compat';
import dayjs, { Dayjs } from 'dayjs';
import { useQuery } from '@apollo/client';
import {
  ErrorPanel,
  MasonryPanel as MP,
  Kard,
  KardBody,
} from '@missionlane/react-shared-ui-library';
import {
  NO_PAYMENT_AMOUNT,
  NO_PAYMENT_BANK,
  NO_PAYMENT_DATE,
} from 'utils/constants';
import PreviousLink from 'components/General/PreviousLink';
import { TrackService } from 'services';
import FlowHeader from '../General/FlowHeader';
import {
  MakePaymentQuery_account_autopay,
  MakePaymentQuery_account_cardDetails,
  MakePaymentQuery_account_paymentInfo,
  MakePaymentQuery_account_statuses,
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
import { H2, H3, H4 } from '@missionlane/compass-ui';
import AccountPickerV2 from 'components/BankAccount/AccountPicker/AccountPickerV2';
import PaymentAmountV2 from './PaymentAmountV2';
import PaymentDateV2 from './PaymentDateV2';
import { PaymentFormLayout } from './PaymentFormLayout';
import { ResponsiveKard } from 'components/General/ResponsiveKard/ResponsiveKard';

const PaymentErrors = ({ errors }: { errors: FormikErrors<FormValues> }) => {
  const mappedErrors = Object.keys(errors).map((errorKey) => errors[errorKey]);

  if (mappedErrors.length) {
    return (
      <MP className="mb4 tr">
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
  statuses?: MakePaymentQuery_account_statuses;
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

const PaymentFormV2 = ({
  data,
  showPaymentsOutage,
  loading,
  paymentInfo,
  autopay,
  nextStep,
  cardDetails,
  statuses,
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
    <div className="bg-white nb6 pb7 ph0-l mt4">
      {!showMulticardExperience && (
        <FlowHeader header="" linkComponent={<PreviousLink />} />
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
          <PaymentFormLayout
            statuses={statuses}
            autopay={autopay}
            upcomingPayments={upcomingPayments}
          >
            <Form>
              <ResponsiveKard header="Make a payment">
                <div>
                  <div className="mb5">
                    <H4>1. Select payment amount</H4>
                  </div>
                  <PaymentAmountV2
                    paymentInfo={
                      paymentInfo ||
                      ({} as MakePaymentQuery_account_paymentInfo)
                    }
                    upcomingPayments={upcomingPayments}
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
                </div>
                <div>
                  <div className="mv5">
                    <H4>2. Select a payment date</H4>
                  </div>
                  <PaymentDateV2
                    showWarning={
                      !upcomingPaymentsQueryLoading && !!upcomingPaymentsError
                    }
                    amountType={values.amountId}
                    paymentInfo={
                      paymentInfo ||
                      ({} as MakePaymentQuery_account_paymentInfo)
                    }
                    upcomingPayments={upcomingPayments}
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
                </div>
                <div>
                  <div className="mv5">
                    <H4>3. Pay from</H4>
                  </div>
                  <AccountPickerV2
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
                </div>
                <PaymentErrors errors={errors} />
                <div className="mt5">
                  <PaymentConfirmationButtons
                    onSubmit={handleSubmit}
                    disabled={!isValid}
                    text="Review payment"
                  />
                </div>
              </ResponsiveKard>
            </Form>
          </PaymentFormLayout>
        )}
      </Formik>
    </div>
  );
};

export default PaymentFormV2;

function getEarliestPaymentDate(showPaymentsOutage?: boolean): Dayjs {
  if (showPaymentsOutage) {
    return dayjs().add(1, 'day');
  }
  return dayjs();
}
