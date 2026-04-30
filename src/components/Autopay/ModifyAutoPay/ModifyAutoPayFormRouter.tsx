import { Redirect } from 'react-router-dom';
import { LoadingPage } from '../../General/Loading';
import AutoPayForm from '../AutoPayForm/AutoPayForm';
import { gql, useMutation } from '@apollo/client';
import { useAccount } from 'components/Auth/AccountContext';
import { GenericFallbackFullPage } from 'components/GenericFallbacks/GenericFallbackFull';
import { FlowManager } from '@missionlane/react-shared-ui-library';
import AutoPayConfirm from '../AutoPayConfirm';
import AutoPaySuccess from '../AutoPaySuccess';
import { Source } from 'graphql/globalTypes';
import { ADD_UPDATE_AUTOPAY_QUERY, GET_AUTOPAY } from '../queries';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import { AddUpdateAutopay } from '../types/AddUpdateAutopay';
import PageWrapper from 'components/App/PageWrapper';
import { formatCardLast4 } from 'utils/formatters';
import { useFlags } from 'launchdarkly-react-client-sdk';
import PreviousLink from 'components/General/PreviousLink';
import { PaymentsBreadcrumbs } from 'components/Payments/PaymentsBreadcrumbs';

const UDPATE_AUTOPAY = gql`
  mutation UpdateAutopay(
    $accountId: String!
    $source: Source!
    $id: String!
    $authorizationText: String!
    $fundingAccountId: Long!
    $paymentType: PaymentType!
    $amount: Int!
    $dayOfMonth: Int!
  ) {
    updateAutopay(
      accountId: $accountId
      source: $source
      id: $id
      authorizationText: $authorizationText
      fundingAccountId: $fundingAccountId
      paymentType: $paymentType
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

const ModifyAutoPayFormRouter = () => {
  const { showMulticardExperience } = useFlags();
  const { accountId } = useAccount();
  const { data, error, loading } = useAccountIdQuery<AddUpdateAutopay>(
    ADD_UPDATE_AUTOPAY_QUERY,
  );

  const [updateAutopay] = useMutation(UDPATE_AUTOPAY, {
    // TODO this might not be needed, test
    refetchQueries: [{ query: GET_AUTOPAY, variables: { accountId } }],
  });

  if (loading) {
    return <LoadingPage />;
  }

  if (error) {
    return <GenericFallbackFullPage />;
  }

  if (!data?.account?.autopay || data.account.autopay.length === 0) {
    return <Redirect to="add-auto-pay" />;
  }

  const { account, fundingAccounts } = data;
  const { autopay: autopayList, paymentInfo } = account;

  const formData = autopayList[0];

  /**
   * @deprecated This is used to appease Typescript while we use the untyped FlowManager
   * @TODO Kill the FlowManager
   */
  const flowManagerDefaults = {
    data: formData,
    nextStep: () => undefined,
    previousStep: () => undefined,
  };

  const header = 'Modify your plan';

  const pageTitle = showMulticardExperience
    ? {
        primaryText: header,
        secondaryText: formatCardLast4(data.account.cardDetails.last4),
      }
    : undefined;

  return (
    <PageWrapper pageTitle={pageTitle}>
      <div className="sans-serif lh-copy">
        <PaymentsBreadcrumbs
          items={[
            { text: 'Manage autopay', link: '../payments/manage-auto-pay' },
            { text: 'Modify Your Plan' },
          ]}
        />
        <FlowManager defaultData={formData}>
          <AutoPayForm
            {...flowManagerDefaults}
            header={header}
            autopayStartDateRange={account.autopayStartDateRange}
            paymentInfo={paymentInfo}
            fundingAccounts={fundingAccounts || []}
            previousLink={
              <PreviousLink
                to="manage-auto-pay"
                text="Back to manage auto pay"
              />
            }
          />
          <AutoPayConfirm
            {...flowManagerDefaults}
            header={header}
            onConfirm={(values) =>
              updateAutopay({
                variables: {
                  accountId,
                  id: values.id,
                  source: Source.WEB,
                  authorizationText: values.authorizationText,
                  fundingAccountId: values.fundingAccountId,
                  paymentType: values.paymentType,
                  amount: values.amount,
                  dayOfMonth: values.dayOfMonth,
                },
              })
            }
          />
          <AutoPaySuccess
            {...flowManagerDefaults}
            minimumDue={account.paymentInfo.minimumDue}
            upcomingPayments={account.upcomingPayments}
            nextStatementCloseDate={account.paymentInfo.nextStatementCloseDate}
          />
        </FlowManager>
      </div>
    </PageWrapper>
  );
};

export default ModifyAutoPayFormRouter;
