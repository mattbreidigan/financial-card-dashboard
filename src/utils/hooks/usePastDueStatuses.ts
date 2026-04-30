import { ApolloError, gql, useQuery } from '@apollo/client';
import dayjs from 'dayjs';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { useAccount } from 'components/Auth/AccountContext';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { GetPastDueStatus } from './types/GetPastDueStatus';
import { PastDueStatus } from 'graphql/globalTypes';

dayjs.extend(isSameOrBefore);

export const getPastDueStatusQuery = gql`
  query GetPastDueStatus($accountId: String!) {
    account(accountId: $accountId) {
      id
      paymentPlanUrl
      paymentInfo {
        printDueDate
        minimumDue
        nextStatementCloseDate
      }
      balanceInfo {
        currentBalance
        pastDueBalance
      }
      statuses {
        isChargedOff
        isDebitEligible
        pastDueStatus
        isChargedOff
        isDeceased
        hasAppFraud
        isPastDue
        isSettled
        isBankrupt
        isDelinquent
        isPaymentPlanEligible
        pastDueStatus
      }
    }
  }
`;

export interface PastDueStatuses {
  loading: boolean;
  error?: ApolloError;
  status: {
    daysUntilDue?: number;
    dueToday: boolean;
    dueTomorrow: boolean;
    isBankrupt: boolean | undefined;
    /** Checks if the customer is in Bucket 1 */
    isBucket1: boolean;
    /** Checks if the customer is in Buckets 2-5 */
    isBucket2to5: boolean;
    /** Checks if the customer is in Bucket 6 */
    isBucket6: boolean;
    isChargedOff: boolean | undefined;
    isDebitEligible: boolean | undefined;
    isDelinquent: boolean | undefined;
    isLate: boolean;
    isOverDue: boolean;
    /** Checks if the customer is Past Due */
    isPastDue: boolean;
    isPaymentPlanEligible: boolean | undefined;
    /**checks if the customer is in recoveries */
    isRecoveries: boolean;
    isSettled: boolean | undefined;
    minimumDue: number | undefined;
    noDueDate: boolean;
    nextStatementCloseDate: string | undefined;
    /** Customers past due balance */
    pastDueBalance: number | undefined;
    paymentPlanURL: string;
    printDueDate: string | null | undefined;
    /** checks if the customers account is settled/closed */
    settledAccount: boolean;
  };
}

export const usePastDueStatuses = (): PastDueStatuses => {
  const { accountId } = useAccount();
  const showPastDueExperience = useFlags();
  const { loading, error, data } = useQuery<GetPastDueStatus>(
    getPastDueStatusQuery,
    { variables: { accountId } },
  );

  const { paymentInfo, statuses, balanceInfo, paymentPlanUrl } =
    data?.account || {};

  /** PaymentInfo query values */
  const { printDueDate, nextStatementCloseDate, minimumDue } =
    paymentInfo || {};
  const noDueDate = !printDueDate;

  /** Statuses query values */
  const {
    isBankrupt,
    isChargedOff,
    isDebitEligible,
    isDelinquent,
    isPaymentPlanEligible,
    isSettled,
  } = statuses || {};
  const isPastDue = !!showPastDueExperience && !!statuses?.isPastDue;

  /** Dayjs values*/
  const dueDate = dayjs(printDueDate);
  const formattedCycleDay = dayjs(paymentInfo?.nextStatementCloseDate);
  const now = dayjs();
  const today = dayjs().startOf('day');

  /** PaymentDue values */
  const daysUntilDue = dueDate.diff(today, 'days');
  const dueToday = daysUntilDue === 0;
  const dueTomorrow = daysUntilDue === 1;
  const isOverDue = daysUntilDue < 0;

  const paymentPlanURL = paymentPlanUrl || '';
  const pastDueBalance = balanceInfo?.pastDueBalance || 0;

  /** Settled account */
  const settledAccount = !!isSettled && !!showPastDueExperience;

  /** Late */
  const isLate =
    now.isSameOrBefore(formattedCycleDay, 'date') &&
    now.isAfter(dueDate, 'date') &&
    statuses?.pastDueStatus === null;

  /** Past Due: bucket 1 */
  const isBucket1 =
    !isChargedOff &&
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_1_30_DAYS;

  /** Past Due: buckets 2-5 */
  const isBucket2to5 =
    !isChargedOff &&
    (statuses?.pastDueStatus === PastDueStatus.PAST_DUE_31_60_DAYS ||
      statuses?.pastDueStatus === PastDueStatus.PAST_DUE_61_90_DAYS ||
      statuses?.pastDueStatus === PastDueStatus.PAST_DUE_91_120_DAYS ||
      statuses?.pastDueStatus === PastDueStatus.PAST_DUE_121_150_DAYS);

  /** Past Due: bucket 6 */
  const isBucket6 =
    !isChargedOff &&
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_151_180_DAYS;

  /** Recoveries */
  const isBucket7to1c =
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_181_210_DAYS ||
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_211_240_DAYS ||
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_241_270_DAYS ||
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_271_300_DAYS ||
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_301_330_DAYS ||
    statuses?.pastDueStatus === PastDueStatus.PAST_DUE_331_PLUS_DAYS;

  const Bucket7to1cNotSettled = isBucket7to1c && !statuses?.isSettled;

  const unknownBucketInRecoveries =
    statuses?.pastDueStatus === PastDueStatus.UNKNOWN &&
    !statuses?.isSettled &&
    statuses?.isChargedOff;

  const isRecoveries = Bucket7to1cNotSettled || unknownBucketInRecoveries;

  return {
    loading,
    error,
    status: {
      daysUntilDue,
      dueToday,
      dueTomorrow,
      isBankrupt,
      isBucket1,
      isBucket2to5,
      isBucket6,
      isChargedOff,
      isDebitEligible,
      isDelinquent,
      isLate,
      isOverDue,
      isPaymentPlanEligible,
      isPastDue,
      isRecoveries,
      isSettled,
      noDueDate,
      minimumDue,
      nextStatementCloseDate,
      paymentPlanURL,
      pastDueBalance,
      printDueDate,
      settledAccount,
    },
  };
};
