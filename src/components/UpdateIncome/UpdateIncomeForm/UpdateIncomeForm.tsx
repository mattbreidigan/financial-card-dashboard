import { useEffect, useState } from 'react';
import { Redirect } from 'react-router-dom';
import { Form, Formik, FormikHelpers } from 'formik';
import { Formik as ForFormik } from '@missionlane/react-shared-ui-library';
import * as Yup from 'yup';
import incomeAndMortgageCircle from 'assets/incomeAndMortgageCircle.svg';
import FlowHeader from 'components/General/FlowHeader';
import CancelLink from 'components/General/CancelLink';
import PreviousLink from 'components/General/PreviousLink';
import { TrackService } from 'services';
import DashboardFeedbackButton from 'components/Button/DashboardFeedbackButton/DashboardFeedbackButton';
import { gql, useMutation } from '@apollo/client';
import { updateIncomeTooltipText } from './updateIncomeTooltipText';
import { UpdateIncomeErrorPanel } from './UpdateIncomeErrorPanel';
import { useHistory } from 'react-router-dom';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { P3 } from '@missionlane/compass-ui';

const { MoneyField, FormikSubmitErrorPanel } = ForFormik;

const validation = Yup.object().shape({
  newAnnualIncome: Yup.string()
    .nullable(true)
    .required('Total Annual Income is required'),
  newMonthlyLiving: Yup.string()
    .nullable(true)
    .required('Monthly Rent or Mortgage Payment is required'),
});

export const UPDATE_FINANCIAL_INFO = gql`
  mutation UpdateFinancialInfo($annualIncome: Int!, $monthlyLiving: Int!) {
    updateFinancialInfo(
      financialInfo: {
        annualIncome: $annualIncome
        monthlyLiving: $monthlyLiving
      }
    ) {
      annualIncome
      monthlyLiving
      shouldGetCLIPTout
      eligibleForUpdate
    }
  }
`;

interface UpdateIncomeFormValues {
  newAnnualIncome: number;
  newMonthlyLiving: number;
}

interface UpdateIncomeFormProps {
  annualIncome: number;
  monthlyLiving: number;
}

const UpdateIncomeForm = ({
  annualIncome,
  monthlyLiving,
}: UpdateIncomeFormProps) => {
  const history = useHistory();
  const { showMulticardExperience } = useFlags();
  const [isRedirect, setIsRedirect] = useState(false);
  const [updateFinancialInfo, { error: updateFinancialInfoError }] =
    useMutation(UPDATE_FINANCIAL_INFO, {
      update(cache, { data: updateFinancialInfoResponse }) {
        cache.modify({
          fields: {
            customer(existingCustomer) {
              return {
                ...existingCustomer,
                financialInfo: updateFinancialInfoResponse.updateFinancialInfo,
              };
            },
          },
        });
      },
    });

  useEffect(() => {
    TrackService.page('Income Update');
  }, []);

  const redirectOnSuccess = () => {
    setTimeout(() => setIsRedirect(true), 1500);
  };

  const handleSubmit = async (
    values: UpdateIncomeFormValues,
    { setSubmitting }: FormikHelpers<UpdateIncomeFormValues>,
  ) => {
    try {
      await updateFinancialInfo({
        variables: {
          annualIncome: values.newAnnualIncome,
          monthlyLiving: values.newMonthlyLiving,
        },
      });
      setSubmitting(false);
      redirectOnSuccess();
    } catch (e) {
      setSubmitting(false);
    }
  };

  if (isRedirect) {
    return (
      <Redirect
        push
        to={{
          pathname: '..',
          state: {
            butterBar: {
              message: 'Information Updated',
              variant: 'success',
            },
          },
        }}
      />
    );
  }

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          header="Update Your Information"
          linkComponent={<PreviousLink />}
        />
      )}
      <Formik
        initialValues={{
          newAnnualIncome: annualIncome || 0,
          newMonthlyLiving: monthlyLiving || 0,
        }}
        validationSchema={validation}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, submitCount, isValid }) => {
          return (
            <Form>
              <div className="flex flex-column flex-row-ns items-center">
                <div className="center w-50 pa2 mr4-ns mb2 mb0-ns">
                  <img
                    src={incomeAndMortgageCircle}
                    alt="Income And Mortgage Illustration"
                  />
                </div>
                <div>
                  <P3>
                    We need to make sure we've got your latest income and
                    mortgage or rent information.
                  </P3>
                  <MoneyField
                    id="newAnnualIncome"
                    name="newAnnualIncome"
                    label={
                      <div>
                        Total Annual Income{' '}
                        {/* TODO: the typeface, alignment on mobile, and line-height
                           for the tooltip need to be updated in react shared */}
                        <i
                          className="show-label relative pointer fas fa-question-circle blue hover-indigo"
                          aria-label={updateIncomeTooltipText}
                        />
                      </div>
                    }
                    maxValue={999999}
                  />
                  <MoneyField
                    id="newMonthlyLiving"
                    name="newMonthlyLiving"
                    label="Monthly Rent or Mortgage Payment"
                    maxValue={999999}
                  />
                  <FormikSubmitErrorPanel
                    className="mb5"
                    errorMessage="Please fix errors above"
                  />

                  {updateFinancialInfoError && (
                    <div className="mb4">
                      <UpdateIncomeErrorPanel />
                    </div>
                  )}
                  <div className="tr">
                    <CancelLink
                      className="dib pa3 tc"
                      linkOnClick={history.goBack}
                    />
                    <DashboardFeedbackButton
                      defaultText="Submit"
                      type="submit"
                      actingText="Submitting..."
                      isSuccess={submitCount > 0 && !updateFinancialInfoError}
                      sucessText="Success!"
                      isActing={isSubmitting}
                      disabled={!isValid}
                    />
                  </div>
                </div>
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default UpdateIncomeForm;
