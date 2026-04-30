import { useHistory } from 'react-router-dom';
import { CheckIcon } from '@missionlane/react-shared-ui-library';

import PaymentDisplay from 'components/MakePayment/PaymentDisplay';
import FlowHeader from '../General/FlowHeader';
import { useAccountSummaryPath } from 'utils/hooks/useAccountSummaryPath';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { Button, Spacer } from '@missionlane/compass-ui';

const CancelPaymentSuccess = ({ data }) => {
  const { showMulticardExperience } = useFlags();
  const { amount, id, fundingAccount } = data.payment || {};
  const accountSummaryPath = useAccountSummaryPath();
  const history = useHistory();

  return (
    <div>
      {!showMulticardExperience && (
        <FlowHeader className="mb3" header="Payment canceled" />
      )}
      <div className="ph3 ph0-l mb6">
        <div className="w-40-l center">
          <h4>
            <CheckIcon className="green mr2" />
            Payment successfully canceled
          </h4>
          <div className="light-ink mv4">
            We&rsquo;ve sent you a confirmation email with the details of your
            canceled payment. Your confirmation number is {id}.
          </div>
          <PaymentDisplay
            amount={amount * -1}
            paymentDate={data.date}
            fundingAccount={fundingAccount}
            className="ml0 mv4"
          />
        </div>
        <div className="container justify-center">
          <Button
            text="Schedule a new payment"
            variant="text"
            onPress={() => {
              history.push('../pay');
            }}
          ></Button>
          <Spacer size="s" direction="horizontal"></Spacer>
          <Button
            text="Back to dashboard"
            variant="outlined"
            onPress={() => {
              history.push({ pathname: accountSummaryPath });
            }}
          ></Button>
        </div>
      </div>
    </div>
  );
};

export default CancelPaymentSuccess;
