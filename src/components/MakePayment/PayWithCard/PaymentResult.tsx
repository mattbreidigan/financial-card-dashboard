import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  isSubmitCardPaymentSuccess,
  SubmitCardPaymentResponse,
} from 'components/BankCardDetails/types';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import PaymentDisplay from '../PaymentDisplay';
import { PaymentMethodName } from 'components/Pay/Pay';
import { PaymentsSuccessButtons } from '../PaymentsSuccessButtons';

interface PaymentResultProps {
  response: SubmitCardPaymentResponse;
  paymentMethodName: PaymentMethodName;
}

export const PaymentResult: React.FC<PaymentResultProps> = ({
  response,
  paymentMethodName,
}) => (
  <div className="PayWithCard">
    {isSubmitCardPaymentSuccess(response) ? (
      <div className="mw8 ph3 pb5 ph0-l mt4 center">
        <div className="w-40-l center">
          <h4>
            <FontAwesomeIcon icon={faCheckCircle} className="green mr2" />{' '}
            <strong>Done!</strong>
          </h4>
          <div className="ink mv4">
            <strong> You&apos;ve made your payment. </strong>
            Keep an eye out for a payment labeled
            <strong> &ldquo;Mission Lane Visa&rdquo; </strong>
            on your bank statement.
          </div>
          <div className="ink mv4">
            We&apos;ve sent you a confirmation email with the details of your
            payment.
            {response.id && (
              <span>
                <strong> Your confirmation number is {response.id}.</strong>
              </span>
            )}
          </div>
          <h3 className="fw7 ink f4">
            <strong>Payment Details</strong>
          </h3>
          <PaymentDisplay
            amount={response.amount}
            isImmediate={true}
            paymentDate={response.date}
            paymentMethod={paymentMethodName}
            className="ml0 mv4"
          />
          <PaymentsSuccessButtons />
        </div>
      </div>
    ) : (
      <GenericFallbackFull />
    )}
  </div>
);
