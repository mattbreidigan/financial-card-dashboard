import { FallbackTextBox } from '@missionlane/react-shared-ui-library';
import { formatCents, getUTC } from '@missionlane/js-utils';
import { CONTACT_US_LINK } from 'utils/constants';
import { BugsnagErrorBoundary } from '../../General/Bugsnag';
import { gql } from '@apollo/client';
import {
  PaymentKardHeaderLeadNormalFragment_balanceInfo,
  PaymentKardHeaderLeadNormalFragment_paymentInfo,
} from './types/PaymentKardHeaderLeadNormalFragment';
import { Notification } from '@missionlane/compass-ui';

export const PAYMENT_KARD_HEADER_LEAD_NORMAL_FRAGMENT = gql`
  fragment PaymentKardHeaderLeadNormalFragment on Account {
    statuses {
      isPastDue
    }
    paymentInfo {
      minimumDue
      printDueDate
    }
    balanceInfo {
      remainingStatementBalance
      statementBalance
    }
  }
`;

interface PaymentDueCopyProps {
  minimumDue: number;
}

const PaymentDueCopy = ({ minimumDue }: PaymentDueCopyProps) => {
  if (!minimumDue || minimumDue === 0) {
    return <h4 id="min-payment-copy">No minimum payment due</h4>;
  }

  return <h4>Minimum payment due: {formatCents(minimumDue)}</h4>;
};

interface DescriptionCopyProps {
  minimumDue?: number;
  printDueDate?: string | null;
  remainingStatementBalance?: number;
  statementBalance: number;
  isPastDue: boolean;
}

const DescriptionCopy = ({
  minimumDue,
  printDueDate,
  remainingStatementBalance,
  statementBalance,
  isPastDue,
}: DescriptionCopyProps) => {
  if (minimumDue === undefined || remainingStatementBalance === undefined) {
    return (
      <div className="mt3 mb4">
        <Notification level="warning">
          Sorry, we're having trouble showing some of your payment information.
          Check back in a bit.
        </Notification>
      </div>
    );
  }

  if (minimumDue > 0 && printDueDate) {
    return <p>{getUTC(printDueDate).format('dddd, M/D/YY')} by 5:59 p.m. ET</p>;
  }

  if (remainingStatementBalance > 0) {
    return (
      <p id="remaining-statement-balance">
        Your remaining statement balance is
        <span> {formatCents(remainingStatementBalance)}. </span>
        {!isPastDue && (
          <b className="green">
            Pay by your due date
            {printDueDate
              ? ` of ${getUTC(printDueDate).format('dddd, M/D/YY')}`
              : ''}{' '}
            to reduce interest charges.
          </b>
        )}
      </p>
    );
  }

  if (remainingStatementBalance <= 0 && statementBalance > 0) {
    return (
      <p id="statement-balance-paid">
        You paid off your last statement balance of
        <b> {formatCents(statementBalance)} </b>
        and saved on interest charges. Nice job! 👍
      </p>
    );
  }
  return <div />;
};

interface Props {
  isPastDue?: boolean;
  paymentInfo?: PaymentKardHeaderLeadNormalFragment_paymentInfo;
  balanceInfo?: PaymentKardHeaderLeadNormalFragment_balanceInfo;
}

const PaymentKardHeaderLeadNormal = ({
  isPastDue,
  paymentInfo,
  balanceInfo,
}: Props) => {
  return (
    <BugsnagErrorBoundary
      FallbackComponent={() => (
        <FallbackTextBox contactUsHref={CONTACT_US_LINK} />
      )}
    >
      <div data-testid="payment-kard-header-lead-normal">
        <div className="mb4">
          <PaymentDueCopy minimumDue={paymentInfo?.minimumDue || 0} />
          <DescriptionCopy
            minimumDue={paymentInfo?.minimumDue}
            printDueDate={paymentInfo?.printDueDate}
            remainingStatementBalance={balanceInfo?.remainingStatementBalance}
            statementBalance={balanceInfo?.statementBalance || 0}
            isPastDue={!!isPastDue}
          />
        </div>
      </div>
    </BugsnagErrorBoundary>
  );
};

export default PaymentKardHeaderLeadNormal;
