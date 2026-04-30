import { Link } from 'react-router-dom';
import { CheckIcon } from '@missionlane/react-shared-ui-library';
import AutoPayPaymentDisplay from 'components/Autopay/AutoPayPaymentDisplay';
import PreviousLink from 'components/General/PreviousLink';
import FlowHeader from '../../General/FlowHeader';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { CancelAutopayFlowManagerData } from './types/types';
import isNil from 'utils/isNil';
import GenericFallbackKard from 'components/GenericFallbacks/GenericFallbackKard';
import { PaymentsSuccessButtons } from 'components/MakePayment/PaymentsSuccessButtons';

interface Props {
  data: CancelAutopayFlowManagerData;
}

const CancelAutoPaySuccess = ({
  data: { id, amount, paymentType, dayOfMonth, fundingAccount },
}: Props) => {
  const { showMulticardExperience } = useFlags();

  if (!id || isNil(amount) || !paymentType || !fundingAccount || !dayOfMonth) {
    return <GenericFallbackKard />;
  }

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader
          className="pb3 mb3"
          header="Auto pay canceled"
          linkComponent={<PreviousLink />}
        />
      )}
      <div className="pb3 ph0-l ph3 mb6">
        <div className="w-50-l center">
          <h4>
            <CheckIcon className="green m2" /> You can re-enroll in auto pay at
            any time
          </h4>
          <div className="light-ink fw1 mv4">
            We&rsquo;ve sent you a confirmation email with the details of your
            canceled plan. Your confirmation number is {id}.
          </div>
          <AutoPayPaymentDisplay
            amount={amount}
            paymentType={paymentType}
            dayOfMonth={dayOfMonth}
            fundingAccount={fundingAccount}
            paymentDateLabel="Next payment"
          />
          <PaymentsSuccessButtons>
            <Link
              className="link sans-serif blue hover-indigo dib w-100 w-auto-ns pa3 tc mr2-ns"
              to="add-auto-pay"
            >
              Set up a new plan
            </Link>
          </PaymentsSuccessButtons>
        </div>
      </div>
    </div>
  );
};

export default CancelAutoPaySuccess;
