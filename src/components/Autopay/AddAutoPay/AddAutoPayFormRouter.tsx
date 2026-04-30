import { Redirect } from 'react-router-dom';
import Loading from 'components/General/Loading';
import AutoPayForm from '../AutoPayForm/AutoPayForm';
import { gql, useMutation } from '@apollo/client';
import { useAccount } from 'components/Auth/AccountContext';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { FlowManager } from '@missionlane/react-shared-ui-library';
import AutoPayConfirm from '../AutoPayConfirm';
import AutoPaySuccess from '../AutoPaySuccess';
import { AccountType, Source } from 'graphql/globalTypes';
import { ADD_UPDATE_AUTOPAY_QUERY, GET_AUTOPAY } from '../queries';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import UnderConstructionCTA from 'components/GenericFallbacks/UnderConstructionCTA';
import { AddUpdateAutopay } from '../types/AddUpdateAutopay';
import { CreateAutopay, CreateAutopayVariables } from './types/CreateAutopay';
import { formatCardLast4 } from 'utils/formatters';
import PageWrapper from 'components/App/PageWrapper';
import { useFlags } from 'launchdarkly-react-client-sdk';
import PreviousLink from 'components/General/PreviousLink';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';

const CREATE_AUTOPAY = gql`
  mutation CreateAutopay(
    $accountId: String!
    $source: Source!
    $authorizationText: String!
    $fundingAccountId: Long!
    $paymentType: PaymentType!
    $accountType: AccountType!
    $amount: Int!
    $dayOfMonth: Int!
  ) {
    createAutopay(
      accountId: $accountId
      source: $source
      authorizationText: $authorizationText
      fundingAccountId: $fundingAccountId
      paymentType: $paymentType
      accountType: $accountType
      amount: $amount
      dayOfMonth: $dayOfMonth
    ) {
      amount
      confirmationId
      dayOfMonth
      eftaUrl
      fundingAccount {
        id
        numberLast4
        bankName
      }
      id
      nextPaymentDate
      paymentType
      scheduleStatus
    }
  }
`;

const AddAutoPayFormRouter = () => {
  const { showMulticardExperience } = useFlags();
  const { accountId } = useAccount();
  const { data, loading } = useAccountIdQuery<AddUpdateAutopay>(
    ADD_UPDATE_AUTOPAY_QUERY,
  );
  const [createAutopay] = useMutation<CreateAutopay, CreateAutopayVariables>(
    CREATE_AUTOPAY,
    { refetchQueries: [{ query: GET_AUTOPAY, variables: { accountId } }] },
  );

  if (loading) {
    return <Loading />;
  }

  if (!data?.account) {
    return <UnderConstructionCTA />;
  }

  /**
   * @deprecated This is used to appease Typescript while we use the untyped FlowManager
   * @TODO Kill the FlowManager
   */
  const flowManagerDefaults = {
    data: {
      amount: undefined,
      nextPaymentDate: undefined,
      paymentType: undefined,
      dayOfMonth: undefined,
      confirmationId: undefined,
      fundingAccount: undefined,
      id: undefined,
      firstPaymentDate: undefined,
    },
    nextStep: () => undefined,
    previousStep: () => undefined,
  };

  const header = 'Set up autopay';

  const pageTitle = showMulticardExperience
    ? {
        primaryText: header,
        secondaryText: formatCardLast4(data.account.cardDetails.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <BugsnagErrorBoundary FallbackComponent={GenericFallbackFull}>
        <div className="sans-serif lh-copy">
          <PaymentsBreadcrumbs items={[{ text: 'Set up autopay' }]} />
          <FlowManager>
            {data.account.autopay.length ? (
              // if user already has an autopay, redirect them to manage-auto-pay
              <Redirect to="manage-auto-pay" />
            ) : (
              <AutoPayForm
                {...flowManagerDefaults}
                header={header}
                autopayStartDateRange={data.account.autopayStartDateRange}
                paymentInfo={data.account.paymentInfo}
                fundingAccounts={data.fundingAccounts || []}
                previousLink={
                  <PreviousLink to="../payments" text="Back to payments" />
                }
              />
            )}
            <AutoPayConfirm
              {...flowManagerDefaults}
              header={header}
              onConfirm={(values) =>
                createAutopay({
                  variables: {
                    accountId,
                    source: Source.WEB,
                    authorizationText: values.authorizationText,
                    fundingAccountId: values.fundingAccountId,
                    paymentType: values.paymentType,
                    accountType: AccountType.CREDIT_CARD,
                    amount: values.amount,
                    dayOfMonth: values.dayOfMonth,
                  },
                })
              }
            />
            <AutoPaySuccess
              {...flowManagerDefaults}
              minimumDue={data.account.paymentInfo.minimumDue}
              upcomingPayments={data.account.upcomingPayments}
              nextStatementCloseDate={
                data.account.paymentInfo.nextStatementCloseDate
              }
            />
          </FlowManager>
        </div>
      </BugsnagErrorBoundary>
    </PageWrapper>
  );
};

export default AddAutoPayFormRouter;
