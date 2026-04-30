import {
  FallbackTextBox,
  TroubleBadge,
} from '@missionlane/react-shared-ui-library';
import { formatCents } from '@missionlane/js-utils';
import { CONTACT_US_LINK } from 'utils/constants';
import { BugsnagErrorBoundary } from '../../General/Bugsnag';
import { gql } from '@apollo/client';
import {
  PaymentKardHeaderLeadWarningFragment_paymentInfo,
  PaymentKardHeaderLeadWarningFragment_statuses,
} from './types/PaymentKardHeaderLeadWarningFragment';
import SupportPhoneLink from 'components/General/SupportPhoneLink';

export const PAYMENT_KARD_HEADER_LEAD_WARNING_FRAGMENT = gql`
  fragment PaymentKardHeaderLeadWarningFragment on Account {
    statuses {
      isDelinquent
      isChargedOff
      isPaymentPlanEligible
      isBankrupt
    }
    paymentInfo {
      minimumDue
    }
  }
`;

interface DescriptionProps {
  isDelinquent: boolean;
  isChargedOff: boolean;
  isPaymentPlanEligible: boolean;
}

const Description = ({
  isDelinquent,
  isChargedOff,
  isPaymentPlanEligible,
}: DescriptionProps) => {
  if (isChargedOff && isPaymentPlanEligible) {
    return (
      <p>Manage your payment plan, or see what options we have to help you.</p>
    );
  }

  if (isDelinquent || isChargedOff) {
    return (
      <p>
        Contact us at <SupportPhoneLink shouldCallRecoveries={isChargedOff} />{' '}
        if you have any questions.
      </p>
    );
  }

  return null;
};

interface DelinquentCopyProps {
  minimumDue: number;
}

const DelinquentCopy = ({ minimumDue }: DelinquentCopyProps) => (
  <p className="red">{`Minimum payment due: ${formatCents(minimumDue)}`}</p>
);

interface Props {
  statuses?: PaymentKardHeaderLeadWarningFragment_statuses;
  paymentInfo?: PaymentKardHeaderLeadWarningFragment_paymentInfo;
}

const PaymentKardHeaderLeadWarning = ({ statuses, paymentInfo }: Props) => {
  return (
    <BugsnagErrorBoundary
      FallbackComponent={() => (
        <FallbackTextBox contactUsHref={CONTACT_US_LINK} />
      )}
    >
      <div className="mt2 mb3">
        {!statuses?.isBankrupt && (
          <TroubleBadge className="br2 pa1 bg-red">
            <b className="white">Past Due</b>
          </TroubleBadge>
        )}
      </div>
      {statuses?.isDelinquent && (
        <DelinquentCopy minimumDue={paymentInfo?.minimumDue || 0} />
      )}
      <Description
        isDelinquent={!!statuses?.isDelinquent}
        isChargedOff={!!statuses?.isChargedOff}
        isPaymentPlanEligible={!!statuses?.isPaymentPlanEligible}
      />
    </BugsnagErrorBoundary>
  );
};

export default PaymentKardHeaderLeadWarning;
