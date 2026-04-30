import PaymentKardHeaderLeadWarning from './PaymentKardHeaderLeadWarning';
import PaymentKardHeaderLeadNormal from './PaymentKardHeaderLeadNormal';
import {
  PaymentKardHeaderLeadNormalFragment_balanceInfo,
  PaymentKardHeaderLeadNormalFragment_paymentInfo,
  PaymentKardHeaderLeadNormalFragment_statuses,
} from './types/PaymentKardHeaderLeadNormalFragment';
import {
  PaymentKardHeaderLeadWarningFragment_paymentInfo,
  PaymentKardHeaderLeadWarningFragment_statuses,
} from './types/PaymentKardHeaderLeadWarningFragment';

export interface PaymentKardHeaderLeadProps {
  isWarningState: boolean;
  statuses?: PaymentKardHeaderLeadNormalFragment_statuses &
    PaymentKardHeaderLeadWarningFragment_statuses;
  paymentInfo?: PaymentKardHeaderLeadNormalFragment_paymentInfo &
    PaymentKardHeaderLeadWarningFragment_paymentInfo;
  balanceInfo?: PaymentKardHeaderLeadNormalFragment_balanceInfo;
}

const PaymentKardHeaderLead = ({
  isWarningState,
  statuses,
  paymentInfo,
  balanceInfo,
}: PaymentKardHeaderLeadProps) => {
  if (isWarningState) {
    return (
      <PaymentKardHeaderLeadWarning
        paymentInfo={paymentInfo}
        statuses={statuses}
      />
    );
  }

  return (
    <PaymentKardHeaderLeadNormal
      isPastDue={!!statuses?.isPastDue}
      paymentInfo={paymentInfo}
      balanceInfo={balanceInfo}
    />
  );
};

export default PaymentKardHeaderLead;
