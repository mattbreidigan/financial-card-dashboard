import React from 'react';
import { formatCents } from '@missionlane/js-utils';
import { getOrdinalFromDayOfMonth } from 'utils/getOrdinalDate';
import { PaymentType } from 'graphql/globalTypes';
import { AutopayFields } from 'queries/types/AutopayFields';
import { PaymentsOverviewQuery_account_autopay } from './types/PaymentsOverviewQuery';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { useHistory } from 'react-router-dom';
import { TrackService } from 'services';
import { ResponsiveButton } from 'components/Button';

const getAutopayTypeString = (paymentType: PaymentType, amount: number) => {
  if (paymentType === PaymentType.MONTHLY_MINIMUM) {
    return 'Minimum payment amount';
  }
  if (paymentType === PaymentType.MONTHLY_STATEMENT_BALANCE) {
    return 'Statement balance amount';
  }
  if (paymentType === PaymentType.MONTHLY_FIXED) {
    return `Fixed amount of ${formatCents(amount)}`;
  }
  return undefined;
};

interface RecurringPaymentLinkProps {
  path: string;
  header: string;
  children: React.ReactNode;
  trackingName: string;
  trackingProperties?: Record<string, any>;
}

const RecurringPaymentLink = ({
  path,
  header,
  children,
  trackingName,
  trackingProperties,
}: RecurringPaymentLinkProps) => {
  const history = useHistory();

  return (
    <div className="bb bw1 b--ink-20 pa5">
      <ResponsiveButton
        text={header}
        variant="outlined"
        onPress={() => {
          TrackService.click(trackingName, trackingProperties);
          history.push({ pathname: path });
        }}
      ></ResponsiveButton>
      <p className="mt3 mb0">{children}</p>
    </div>
  );
};

interface AutoPayLinkProps {
  autopay?: AutopayFields;
}

const AutoPayLink = ({ autopay }: AutoPayLinkProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  if (autopay) {
    return (
      <RecurringPaymentLink
        path="payments/manage-auto-pay"
        header="Manage auto pay"
        trackingName="Payments Overview: Manage Autopay link"
        trackingProperties={customerAndAccountIds}
      >
        <span className="green b">Active</span>{' '}
        {getAutopayTypeString(autopay.paymentType, autopay.amount)} on the{' '}
        {getOrdinalFromDayOfMonth(autopay.dayOfMonth)} from{' '}
        {autopay.fundingAccount.bankName} (••••
        {autopay.fundingAccount.numberLast4})
      </RecurringPaymentLink>
    );
  }
  return (
    <RecurringPaymentLink
      path="payments/add-auto-pay"
      header="Set up Autopay"
      trackingName="Payments Overview: Set up Autopay link"
      trackingProperties={customerAndAccountIds}
    >
      Add a recurring payment plan
    </RecurringPaymentLink>
  );
};

interface Props {
  isPastDue: boolean;
  isPaymentPlanEligible: boolean;
  isBankrupt: boolean;
  isChargedOff: boolean;
  autopay?: PaymentsOverviewQuery_account_autopay[];
}

const PaymentsOverviewLinks = ({
  isPastDue,
  isPaymentPlanEligible,
  isBankrupt,
  isChargedOff,
  autopay,
}: Props) => {
  if (
    (isPaymentPlanEligible ||
    isBankrupt ||
    isChargedOff ||
    autopay === undefined
    ) ||
     (isPastDue && !autopay.length)
  ) {
    return null;
  }

  return (
    <div className="mt4">
      <AutoPayLink autopay={autopay[0]} />
    </div>
  );
};

export default PaymentsOverviewLinks;
