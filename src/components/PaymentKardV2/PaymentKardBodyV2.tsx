import { Notification, P2 } from '@missionlane/compass-ui';
import { KardBody } from '@missionlane/react-shared-ui-library';
import { getUTC } from '@missionlane/js-utils';
import { PaymentKardQueryV2_account_upcomingPayments } from './types/PaymentKardQueryV2';
import ScheduledPaymentsModalLink from 'components/PaymentKard/PaymentKardHeader/ScheduledPaymentsModalLink';
import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { usePastDueStatuses } from 'utils/hooks/usePastDueStatuses';
import { BucketStatus } from './PaymentKardV2';
import BucketsBody from './BucketsBody';

dayjs.extend(isSameOrBefore);

interface PaymentKardBodyV2Props {
  printDueDate: string | null | undefined;
  upcomingPayments: PaymentKardQueryV2_account_upcomingPayments[] | undefined;
  onUpcomingPaymentsLinkClick: () => void;
  minimumDue: number | undefined;
  cycleDate: string | undefined;
  pastDueBalance: number | undefined;
  pastDueStatus: BucketStatus;
}

interface PastDueBodyProps {
  message: string;
}

export const DEFAULT_LATE_TEXT = `Your payment is late. Make a payment now to avoid becoming past due and your card being blocked.`;
export const LATE_BUT_COVERED_TEXT = (date: string) =>
  `Your payment is late, but don’t worry – your scheduled payment on ${date} will cover it.`;
export const LATE_NOT_COVERED_TEXT = (date: string) =>
  `Your payment is late, and your scheduled payment doesn’t meet the minimum. Pay by ${date} to avoid becoming past due and your card being blocked.`;

const PaymentKardBodyV2 = ({
  printDueDate,
  upcomingPayments,
  onUpcomingPaymentsLinkClick,
  minimumDue,
  cycleDate,
  pastDueBalance,
  pastDueStatus,
}: PaymentKardBodyV2Props) => {
  const { showPastDueExperience } = useFlags();
  const {
    status: { isLate, isPastDue },
  } = usePastDueStatuses();

  const formattedCycleDay = dayjs(cycleDate);
  let latestScheduledPaymentDate: string;

  let totalUpcomingAmountBeforeCycle = upcomingPayments
    ?.filter(({ date }) => dayjs(date) <= formattedCycleDay)
    .reduce((aggregate, payment) => {
      if (minimumDue && aggregate < minimumDue) {
        latestScheduledPaymentDate = payment.date;
        return aggregate + Math.abs(payment.amount);
      } else {
        return aggregate;
      }
    }, 0);

  const getLateText = () => {
    if (
      totalUpcomingAmountBeforeCycle &&
      minimumDue &&
      totalUpcomingAmountBeforeCycle >= minimumDue
    ) {
      return LATE_BUT_COVERED_TEXT(
        dayjs(latestScheduledPaymentDate).format('MMM D'),
      );
    } else if (
      totalUpcomingAmountBeforeCycle &&
      minimumDue &&
      totalUpcomingAmountBeforeCycle < minimumDue
    ) {
      return LATE_NOT_COVERED_TEXT(formattedCycleDay.format('MMM D'));
    } else {
      return DEFAULT_LATE_TEXT;
    }
  };

  const CurrentButLate = ({ message }: PastDueBodyProps) => (
    <div className="pt3">
      <Notification level="warning">{message}</Notification>
    </div>
  );

  const getBucketText = () => {
    if (pastDueStatus === BucketStatus.BUCKET_1) {
      return `Pay your past due balance to be able to use your card again. If you’re able to pay before ${getUTC(
        printDueDate,
      ).format(
        'MM/DD',
      )}, we won’t report your account as past due to the credit bureaus.`;
    }
    if (pastDueStatus === BucketStatus.BUCKET_2_TO_5) {
      return 'Pay your past due balance now to be able to use your card again.';
    }
    if (pastDueStatus === BucketStatus.BUCKET_6) {
      return 'To prevent charging off, pay your past due balance now.';
    }
    return '';
  };

  const BuildCardBody = () => {
    if (isLate) {
      return <CurrentButLate message={getLateText()} />;
    }
    if (isPastDue) {
      const bucketText = getBucketText();
      return (
        <BucketsBody
          printDueDate={printDueDate}
          message={bucketText}
          minimumDue={minimumDue}
          pastDueBalance={pastDueBalance}
        />
      );
    }
    return null;
  };

  return (
    <KardBody className="pt0 pb3-l pb3-ns">
      {!isPastDue && (
        <>
          <P2>Due {getUTC(printDueDate).format('MMM D')}</P2>
          {!!upcomingPayments && upcomingPayments.length > 0 && (
            <div className="pt3">
              <ScheduledPaymentsModalLink
                onShowScheduledPaymentsModal={() => {
                  onUpcomingPaymentsLinkClick();
                }}
                amountOfPayments={upcomingPayments?.length}
              />
            </div>
          )}
        </>
      )}
      {showPastDueExperience && <BuildCardBody />}
    </KardBody>
  );
};

export default PaymentKardBodyV2;
