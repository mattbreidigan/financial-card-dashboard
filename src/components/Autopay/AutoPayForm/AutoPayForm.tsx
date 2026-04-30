import { useEffect } from 'react';
import {
  ErrorPanel,
  MasonryPanel as MP,
} from '@missionlane/react-shared-ui-library';
import * as Yup from 'yup';
import { TrackService } from 'services';
import {
  NO_PAYMENT_AMOUNT,
  NO_PAYMENT_BANK,
  NO_PAYMENT_DATE,
} from '../../../utils/constants';
import PaymentSectionHeading from '../../MakePayment/PaymentSectionHeading';
import AutoPayAmount from '../AutoPayAmount';
import AutoPayDateSelect from '../AutoPayDateSelect';
import AccountPicker from '../../BankAccount/AccountPicker/AccountPicker';
import FlowHeader from '../../General/FlowHeader';
import autoPaymentDateOptions from '../utils/autoPaymentDateOptions';
import { Form, Formik } from 'formik';
import { PaymentType } from 'graphql/globalTypes';
import { AutoPayFormPaymentType, AutopayFormFlowManagerData } from './types';
import {
  AddUpdateAutopay_account_autopay,
  AddUpdateAutopay_account_autopay_fundingAccount,
  AddUpdateAutopay_account_paymentInfo,
  AddUpdateAutopay_fundingAccounts,
} from '../types/AddUpdateAutopay';
import dayjs from 'dayjs';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { PaymentConfirmationButtons } from 'components/MakePayment/PaymentConfirmationButtons';

const buildInitialValues = (
  data: Partial<AutopayFormFlowManagerData>,
  fundingAccounts: AddUpdateAutopay_fundingAccounts[],
  printDueDate: string | null,
): FormValues => {
  return {
    paymentType: data.paymentType,
    amount: data.amount ? data.amount / 100 : 0,
    dayOfMonth: data.dayOfMonth || parseInt(dayjs(printDueDate).format('D')),
    fundingAccount: data.fundingAccount || fundingAccounts[0],
  };
};

const validationSchema = Yup.object().shape({
  fundingAccount: Yup.object().required(NO_PAYMENT_BANK),
  paymentType: Yup.string().required(NO_PAYMENT_AMOUNT),
  amount: Yup.number().when('paymentType', (paymentType) => {
    if (paymentType === PaymentType.MONTHLY_FIXED) {
      return Yup.number()
        .min(25, 'Your entry must be at least $25.')
        .max(4999.99, 'Your entry cannot be more than $4,999.99.');
    }
    return Yup.number();
  }),
  dayOfMonth: Yup.number().required(NO_PAYMENT_DATE),
});

interface Props {
  data: Partial<AutopayFormFlowManagerData>; // from FlowManager
  nextStep: (data: AutopayFormFlowManagerData) => void; // from FlowManager
  autopay?: AddUpdateAutopay_account_autopay;
  paymentInfo: AddUpdateAutopay_account_paymentInfo;
  fundingAccounts: AddUpdateAutopay_fundingAccounts[];
  autopayStartDateRange: number[];
  /**
   * @deprecated will be deprecated in multicard experience
   */
  header: string;
  previousLink?: React.ReactNode;
}

interface FormValues {
  amount: number;
  fundingAccount: AddUpdateAutopay_account_autopay_fundingAccount;
  paymentType: AutoPayFormPaymentType;
  dayOfMonth: number;
}

const AutoPayForm = ({
  header,
  paymentInfo,
  autopayStartDateRange,
  fundingAccounts,
  nextStep,
  previousLink,

  data: formData,
}: Props) => {
  const { showMulticardExperience } = useFlags();
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  useEffect(() => {
    if (customerAndAccountIds.customerId) {
      TrackService.page('Set Up Auto Pay', customerAndAccountIds);
    }
  }, [customerAndAccountIds.customerId]);

  const dueIsDateNextMonth =
    autopayStartDateRange[autopayStartDateRange.length - 1] <
    autopayStartDateRange[0] - 1;

  function dueDateFormatter(date: Date): string {
    const day = String(autopayStartDateRange.slice(-1)).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    const paymentDueDate = year + '-' + month + '-' + day;
    return paymentDueDate;
  }

  function dueDate(): string {
    const date = new Date();
    if (dueIsDateNextMonth) {
      date.setMonth(date.getMonth() + 1);
      return dueDateFormatter(date);
    } else {
      return dueDateFormatter(date);
    }
  }

  const dateOptions = autoPaymentDateOptions(
    paymentInfo.printDueDate === null ? dueDate() : paymentInfo.printDueDate,
    autopayStartDateRange,
  );

  function onSubmit(values: FormValues) {
    TrackService.click(
      'Set Up Auto Pay: Review Auto Pay',
      customerAndAccountIds,
    );

    nextStep({
      amount: values.amount * 100,
      paymentType: values.paymentType,
      dayOfMonth: values.dayOfMonth,
      fundingAccount: values.fundingAccount,
      id: formData?.id,
    });
  }

  const initialValues = buildInitialValues(
    formData,
    fundingAccounts,
    paymentInfo.printDueDate === null ? dueDate() : paymentInfo.printDueDate,
  );

  return (
    <div className="bg-white nb6 ph3 pb7 ph0-l mt4">
      {!showMulticardExperience && (
        <FlowHeader
          className="pb4"
          header={header}
          linkComponent={previousLink}
        />
      )}
      <Formik
        onSubmit={onSubmit}
        initialValues={initialValues}
        validationSchema={validationSchema}
        validateOnMount
      >
        {({ values, setFieldValue, errors, isValid, handleSubmit }) => {
          const displayErrorPanel =
            errors.paymentType || errors.dayOfMonth || errors.fundingAccount;

          return (
            <Form>
              <div className="flex-ns flex-auto-ns flex-column-ns w-two-thirds-ns ph3">
                <div className="flex-ns">
                  <PaymentSectionHeading className="flex-auto-ns tr-ns mr3">
                    Select monthly payment plan
                  </PaymentSectionHeading>
                  <AutoPayAmount
                    className="w-50-ns mb3"
                    onPaymentTypeChange={(id) => {
                      setFieldValue('paymentType', id);
                    }}
                    onAmountChange={(cents) =>
                      setFieldValue('amount', cents ? cents / 100 : undefined)
                    }
                    selected={values.paymentType}
                    amount={values.amount}
                    error={errors.amount}
                  />
                </div>

                <div className="flex-ns">
                  <PaymentSectionHeading className="flex-auto-ns tr-ns mr3">
                    Select payment date
                  </PaymentSectionHeading>
                  <AutoPayDateSelect
                    className="w-50-ns mb3"
                    onChange={(selected) =>
                      setFieldValue('dayOfMonth', selected)
                    }
                    selected={values.dayOfMonth}
                    dateOptions={dateOptions}
                  />
                </div>
                <div className="flex-ns">
                  <PaymentSectionHeading className="flex-auto-ns tr-ns mr3">
                    Pay from
                  </PaymentSectionHeading>
                  <AccountPicker
                    className="w-50-ns mb4"
                    onChange={(acct) => setFieldValue('fundingAccount', acct)}
                    fundingAccounts={fundingAccounts}
                    selected={values.fundingAccount}
                    linkState={{
                      text: 'Back to set up autopay',
                      referrer: location.pathname,
                      prevState: {
                        // @ts-ignore @TODO add location types
                        ...location.state,
                        data: values,
                      },
                    }}
                  />
                </div>

                {displayErrorPanel && (
                  <MP className="mb3 tr">
                    <ErrorPanel
                      errors={[
                        errors.paymentType,
                        errors.dayOfMonth,
                        errors.fundingAccount,
                      ]}
                      className="dib w-100 w-50-ns"
                    />
                  </MP>
                )}

                <PaymentConfirmationButtons
                  onSubmit={handleSubmit}
                  disabled={!isValid}
                  text="Review Autopay"
                />
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default AutoPayForm;
