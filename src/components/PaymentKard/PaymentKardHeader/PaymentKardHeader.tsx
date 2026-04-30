import {
  Hr,
  KardHeader,
  FallbackTextBox,
} from '@missionlane/react-shared-ui-library';

import PaymentKardHeaderLead, {
  PaymentKardHeaderLeadProps,
} from './PaymentKardHeaderLead';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import { CONTACT_US_LINK } from 'utils/constants';
import ScheduledPaymentsModalLink from './ScheduledPaymentsModalLink';

const FallbackUI = () => (
  <KardHeader className="pt4 pb2">
    <FallbackTextBox contactUsHref={CONTACT_US_LINK} />
    <Hr />
  </KardHeader>
);

interface Props extends PaymentKardHeaderLeadProps {
  pendingPaymentsCount: number;
  isWarningState: boolean;
  showScheduledPaymentsLink: boolean;
  onShowScheduledPaymentsModal: () => void;
}

const PaymentKardHeader = ({
  pendingPaymentsCount,
  isWarningState,
  showScheduledPaymentsLink,
  onShowScheduledPaymentsModal,
  statuses,
  paymentInfo,
  balanceInfo,
}: Props) => {
  return (
    <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
      <KardHeader id="payment-kard-header">
        <PaymentKardHeaderLead
          statuses={statuses}
          paymentInfo={paymentInfo}
          balanceInfo={balanceInfo}
          isWarningState={isWarningState}
        />
        {pendingPaymentsCount > 0 && showScheduledPaymentsLink && (
          <div className="mv3 db">
            <ScheduledPaymentsModalLink
              onShowScheduledPaymentsModal={onShowScheduledPaymentsModal}
              amountOfPayments={pendingPaymentsCount}
            />
          </div>
        )}
      </KardHeader>
    </BugsnagErrorBoundary>
  );
};

export default PaymentKardHeader;
