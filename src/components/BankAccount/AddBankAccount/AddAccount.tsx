import React, { useEffect } from 'react';
import {
  Label,
  InfoIcon,
  IntegerInput,
  Tooltip,
  Button,
  Checkbox,
} from '@missionlane/react-shared-ui-library';
import BankCheck from 'components/BankAccount/BankCheck/BankCheck';
import PreviousLink from 'components/General/PreviousLink';
import CancelLink from 'components/General/CancelLink';
import FlowHeader from 'components/General/FlowHeader';
import { TrackService } from 'services';
import { ApolloError, gql, useMutation } from '@apollo/client';
import {
  AddFundingAccountMutation,
  AddFundingAccountMutationVariables,
} from '../types/AddFundingAccountMutation';
import { ADD_FUNDING_ACCOUNT_MUTATION } from '../queries';
import { Channel, FundingAccountStatus } from 'graphql/globalTypes';
import Bugsnag from '@bugsnag/js';
import { Formik, FormikHelpers } from 'formik';
import { ErrorPanel } from '@missionlane/react-shared-ui-library';
import { ACH_FUNDING_ACCOUNTS_QUERY } from 'queries/fundingAccountQueries';
import { FundingAccountFields } from 'queries/types/FundingAccountFields';

const MAX_ROUTING_NUMBER_LENGTH = 9;
const ROUTING_NUMBER_TOOLTIP =
  'Your routing number is the first 9 digits on the bottom left of your check.';
const INVALID_ROUTING_NUMBER = 'Please enter a valid 9-digit routing number.';
const MIN_ACCOUNT_NUMBER_LENGTH = 5;
const MAX_ACCOUNT_NUMBER_LENGTH = 17;
const ACCOUNT_NUMBER_TOOLTIP =
  'Your checking account number is not the same as a debit card number. Find it on the bottom of your check or ask your bank for it.';

export const DEFAULT_FUNDING_ACCOUNT_ERROR =
  'There’s an error with your bank account number. Please double-check it and try again. If you need help, call the number on the back of your card from 9am to 8pm ET.';
export const MAX_FUNDING_ACCOUNTS_ALLOWED_ERROR =
  'It looks like this bank account is already linked to a Mission Lane account. Please add a different one. If you need help, call the number on the back of your card from 9am to 8pm ET.';
export const FUNDING_ACCOUNT_ALREADY_EXIST_ERROR =
  "You've already added this bank account. You can use this account or connect a new one.";
export const ADD_ACCOUNT_QUERY = gql`
  query AddAccountQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      statuses {
        isChargedOff
      }
    }
  }
`;

interface FormValues {
  routingNumber: string;
  accountNumber: string;
  confirmAccountNumber: string;
  isDefault: boolean;
}

interface FormErrors {
  routingNumber?: string;
  accountNumber?: string;
  confirmAccountNumber?: string;
}

export interface AddAccountData {
  fundingAccount: FundingAccountFields;
}

interface AddAccountProps {
  nextStep: (data: AddAccountData) => void;
}

const AddAccount = ({ nextStep }: AddAccountProps) => {
  const [
    addFundingAccount,
    {
      data: addAccountResponse,
      loading: loadingAddAccount,
      error: addAccountError,
    },
  ] = useMutation<
    AddFundingAccountMutation,
    AddFundingAccountMutationVariables
  >(ADD_FUNDING_ACCOUNT_MUTATION, {
    refetchQueries: [{ query: ACH_FUNDING_ACCOUNTS_QUERY }],
  });

  useEffect(() => {
    TrackService.page('Add Account');
  }, []);

  useEffect(() => {
    if (addAccountResponse?.addFundingAccount) {
      nextStep({
        fundingAccount: addAccountResponse.addFundingAccount,
      });
    }
  }, [addAccountResponse]);

  async function onSubmit(
    values: FormValues,
    { setSubmitting }: FormikHelpers<FormValues>,
  ) {
    try {
      await addFundingAccount({
        variables: {
          accountNumber: values.accountNumber,
          routingNumber: values.routingNumber,
          status: values.isDefault
            ? FundingAccountStatus.DEFAULT
            : FundingAccountStatus.ENABLED,
          channel: Channel.WEB,
        },
      });
      setSubmitting(false);
    } catch (e: unknown) {
      // we already notify bugsnag of ApolloErrors in apolloClient
      if (e instanceof Error && !(e instanceof ApolloError)) {
        Bugsnag.notify(e);
      }
      setSubmitting(false);
    }
  }

  const handleErrorCode = (apolloError: ApolloError) => {
    switch (
      apolloError?.graphQLErrors[0]?.extensions?.exception?.body?.errorCode
    ) {
      case 'FUNDING_ACCOUNTS_ALREADY_EXIST':
        return FUNDING_ACCOUNT_ALREADY_EXIST_ERROR;
      case 'FUNDING_ACCOUNTS_MAX_ALLOWED_SHARED_FUNDING_ACCOUNTS':
        return MAX_FUNDING_ACCOUNTS_ALLOWED_ERROR;
      default:
        return DEFAULT_FUNDING_ACCOUNT_ERROR;
    }
  };

  return (
    <div className="flex-auto">
      <FlowHeader
        header="Add a checking account"
        linkComponent={<PreviousLink />}
      />
      <Formik
        initialValues={{
          routingNumber: '',
          accountNumber: '',
          confirmAccountNumber: '',
          isDefault: true,
        }}
        onSubmit={onSubmit}
        validate={validate}
      >
        {({ values, touched, handleSubmit, setFieldValue, errors }) => (
          <div className="mw8 center ph3 pb6 mb6 ph0-l">
            <div className="flex-l flex-column-l items-end-l w-70-l">
              <BankCheck
                className="w-50-l"
                routing={values.routingNumber || '000000000'}
                account={values.accountNumber}
                editAccount
                editRouting={false}
              />
              <div className="flex-l justify-end-l w-100-l">
                <Label
                  className="pr3 border-box w-50-l mv2 tr-l ink"
                  htmlFor="routingNumber"
                >
                  Routing Number{' '}
                  <Tooltip message={ROUTING_NUMBER_TOOLTIP}>
                    <InfoIcon color="blue hover-indigo" />
                  </Tooltip>
                </Label>
                <div className="w-50-l">
                  <IntegerInput
                    data-testid="routingNumber"
                    name="routingNumber"
                    id="routingNumber"
                    errors={
                      touched.routingNumber &&
                      errors.routingNumber && [errors.routingNumber]
                    }
                    value={values.routingNumber}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length <= MAX_ROUTING_NUMBER_LENGTH) {
                        setFieldValue('routingNumber', e.target.value);
                      }
                    }}
                  />
                </div>
              </div>
              <div className="flex-l justify-end-l w-100-l mv4">
                <Label
                  className="pr3 border-box w-50-l mv2 tr-l"
                  htmlFor="accountNumber"
                >
                  <span className="pr2">Checking account number</span>
                  <Tooltip message={ACCOUNT_NUMBER_TOOLTIP}>
                    <InfoIcon color="blue hover-indigo" />
                  </Tooltip>
                </Label>
                <div className="w-50-l">
                  <IntegerInput
                    data-testid="accountNumber"
                    name="accountNumber"
                    id="accountNumber"
                    className="fs-hide"
                    value={values.accountNumber}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length <= MAX_ACCOUNT_NUMBER_LENGTH) {
                        setFieldValue('accountNumber', e.target.value);
                      }
                    }}
                    errors={
                      touched.accountNumber &&
                      errors.accountNumber && [errors.accountNumber]
                    }
                  />
                  <div className="sans-serif f6 ink-70 mt2">
                    We can't accept savings accounts, prepaid cards or debit
                    cards.
                  </div>
                </div>
              </div>
              <div className="flex-l justify-end-l w-100-l">
                <Label
                  className="pr3 border-box mv2 w-50-l tr-l"
                  htmlFor="confirmAccountNumber"
                >
                  Re-enter account number
                </Label>
                <div className="w-50-l">
                  <IntegerInput
                    data-testid="confirmAccountNumber"
                    name="confirmAccountNumber"
                    id="confirmAccountNumber"
                    className="fs-hide"
                    value={values.confirmAccountNumber}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      if (e.target.value.length <= MAX_ACCOUNT_NUMBER_LENGTH) {
                        setFieldValue('confirmAccountNumber', e.target.value);
                      }
                    }}
                    onPaste={(e: React.ChangeEvent<HTMLInputElement>) =>
                      e.preventDefault()
                    }
                    errors={
                      touched.confirmAccountNumber &&
                      errors.confirmAccountNumber && [
                        errors.confirmAccountNumber,
                      ]
                    }
                  />
                </div>
              </div>
              <div className="flex justify-end-l w-50-l mt4">
                <div className="checkbox-wrapper mr3 pa3 br2 bg-white b--ink-30 ba">
                  <Checkbox
                    data-testid="checkBox"
                    disabled={loadingAddAccount}
                    onChange={() =>
                      setFieldValue('isDefault', !values.isDefault)
                    }
                    name="isDefault"
                    id="isDefault"
                    defaultChecked
                  />
                </div>
                <label
                  className="sans-serif ink-70 lh-copy"
                  htmlFor="isDefault"
                >
                  Set this bank account as my default payment account.
                </label>
              </div>
              <div className="flex-l justify-end-l items-baseline-l mt4 mt2-l">
                <Button
                  type="submit"
                  disabled={loadingAddAccount}
                  className="w-auto-l ph3-l order-1-l"
                  fullWidth
                  onClick={handleSubmit}
                >
                  Submit
                </Button>
                <CancelLink className="green db center mt3 mt0-l w-100 w-auto-l pa3 tc order-0-l" />
              </div>
              <div style={{ width: '40%' }} />
            </div>
            {addAccountError && (
              <ErrorPanel
                className="mt2"
                errors={[handleErrorCode(addAccountError)]}
              />
            )}
          </div>
        )}
      </Formik>
    </div>
  );
};

export default AddAccount;

function validate(values: FormValues) {
  let errors: FormErrors = {};

  if (!values.routingNumber || values.routingNumber.length < 9) {
    errors.routingNumber = INVALID_ROUTING_NUMBER;
  }

  if (
    !values.accountNumber ||
    values.accountNumber.length < MIN_ACCOUNT_NUMBER_LENGTH ||
    values.accountNumber.length > MAX_ACCOUNT_NUMBER_LENGTH
  ) {
    errors.accountNumber = 'Please enter a valid checking account number.';
  }

  if (values.accountNumber !== values.confirmAccountNumber) {
    errors.confirmAccountNumber = "The account numbers don't match.";
  }

  return errors;
}
