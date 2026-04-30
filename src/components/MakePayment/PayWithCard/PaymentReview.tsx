import { PaymentMessage, SameDayPaymentMessage } from '../PaymentMessage';
import PaymentDisplay from '../PaymentDisplay';
import FlowPageTitle from 'components/General/FlowPageTitle';
import { PaymentMethodName } from 'components/Pay/Pay';
import { Notification, Spacer } from '@missionlane/compass-ui';
import { PaymentConfirmationButtons } from '../PaymentConfirmationButtons';

interface PaymentReviewProps {
  amount: number;
  acctLast4?: string;
  handleSubmit: () => void;
  submissionError: boolean;
}

const errorMessage =
  'We had trouble processing your payment. Please make sure your information is correct, or check back later.';

export const PaymentReview: React.FC<PaymentReviewProps> = ({
  amount,
  acctLast4,
  handleSubmit,
  submissionError,
}) => {
  return (
    <div>
      <div className="mw8 ph3 pb5 ph0-l mt4 center">
        <div className="w-40-l center">
          <FlowPageTitle>Payment Details</FlowPageTitle>
          <PaymentDisplay
            amount={amount}
            isImmediate
            paymentMethod={PaymentMethodName.DEBIT_CARD}
            className="ml0 mv4"
          />
          {submissionError ? (
            <Notification variant="inline" level="error">
              <span>{errorMessage}</span>
            </Notification>
          ) : (
            <PaymentMessage cardLast4={acctLast4}>
              <SameDayPaymentMessage />
            </PaymentMessage>
          )}
          <Spacer size="xm" direction="vertical" />
          <PaymentConfirmationButtons
            text={submissionError ? 'Edit Payment Details' : 'Submit Payment'}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
};
