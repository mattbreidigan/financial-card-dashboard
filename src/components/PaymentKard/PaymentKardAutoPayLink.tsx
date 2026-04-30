import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import NextLink from '../General/__deprecated__/NextLinkV5';

interface PaymentKardAutoPayLinkProps {
  isBankrupt: boolean;
  isPastDue: boolean;
  isPaymentPlanEligible: boolean;
  hasAutoPay: boolean;
}

const PaymentKardAutoPayLink = ({
  isBankrupt,
  isPastDue,
  isPaymentPlanEligible,
  hasAutoPay,
}: PaymentKardAutoPayLinkProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  if ((isPastDue && !hasAutoPay) || isPaymentPlanEligible || isBankrupt) {
    return null;
  }

  const url = hasAutoPay ? 'payments/manage-auto-pay' : 'payments/add-auto-pay';

  return (
    <NextLink
      to={url}
      trackingName="Account Summary: Set up Autopay link"
      trackingProperties={customerAndAccountIds}
    >
      Autopay
    </NextLink>
  );
};

export default PaymentKardAutoPayLink;
