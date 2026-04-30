import { ErrorPanel } from '@missionlane/react-shared-ui-library';
import AutoPayPaymentDisplay from '../AutoPayPaymentDisplay';
import PreviousLink from '../../General/PreviousLink';
import FlowHeader from '../../General/FlowHeader';
import { gql, useMutation } from '@apollo/client';
import { CancelAutopay, CancelAutopayVariables } from './types/CancelAutopay';
import { useEffect } from 'react';
import AUTOPAY_FIELDS from 'queries/AutopayFieldsFragment';
import { GET_AUTOPAY } from '../queries';
import { useAccount } from 'components/Auth/AccountContext';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import FlowPageTitle from 'components/General/FlowPageTitle';
import Loading from 'components/General/Loading';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { CancelAutopayFlowManagerData } from './types/types';
import { CancelAutopayData_account_autopay } from './types/CancelAutopayData';
import { PaymentConfirmationButtons } from 'components/MakePayment/PaymentConfirmationButtons';

const CANCEL_AUTOPAY_MUTATION = gql`
  mutation CancelAutopay($scheduleId: String!) {
    cancelAutopay(scheduleId: $scheduleId) {
      ...AutopayFields
    }
  }
  ${AUTOPAY_FIELDS}
`;

interface Props {
  autopay: CancelAutopayData_account_autopay | undefined;
  nextStep: (data: CancelAutopayFlowManagerData) => void;
}

const CancelAutoPayConfirmation = ({ autopay, nextStep }: Props) => {
  const { showMulticardExperience } = useFlags();
  const { accountId } = useAccount();
  const [cancelAutopay, { data: cancelAutopayResponse, error, loading }] =
    useMutation<CancelAutopay, CancelAutopayVariables>(
      CANCEL_AUTOPAY_MUTATION,
      {
        variables: { scheduleId: autopay?.id || '' },
        refetchQueries: [{ query: GET_AUTOPAY, variables: { accountId } }],
      },
    );

  useEffect(() => {
    if (cancelAutopayResponse?.cancelAutopay) {
      nextStep(cancelAutopayResponse.cancelAutopay);
    }
  }, [cancelAutopayResponse]);

  if (!autopay) {
    return <GenericFallbackFull />;
  }

  const { amount, paymentType, dayOfMonth, nextPaymentDate, fundingAccount } =
    autopay;

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="sans-serif">
      {!showMulticardExperience && (
        <FlowHeader
          header="Cancel Autopay"
          linkComponent={
            <PreviousLink to="manage-auto-pay" text="Back to manage auto pay" />
          }
        />
      )}
      <div className="mw8 pt3 pb6 ph0-l mt4 center">
        <div className="w-40-l center">
          <FlowPageTitle>Review and confirm</FlowPageTitle>
          <AutoPayPaymentDisplay
            amount={amount}
            paymentType={paymentType}
            dayOfMonth={dayOfMonth}
            firstPaymentDate={nextPaymentDate}
            fundingAccount={fundingAccount}
            paymentDateLabel="Next payment"
          />
          <div className="mb4 light-ink">
            Are you sure? The auto pay plan above will be canceled.
          </div>
          {error && <ErrorPanel className="mb4" errors={error} />}

          <PaymentConfirmationButtons
            onSubmit={cancelAutopay}
            disabled={loading}
            text="Cancel Autopay"
          />
        </div>
      </div>
    </div>
  );
};

export default CancelAutoPayConfirmation;
