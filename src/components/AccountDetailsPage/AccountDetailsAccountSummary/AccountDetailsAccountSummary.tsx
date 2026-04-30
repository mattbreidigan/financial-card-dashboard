import { gql } from '@apollo/client';
import { formatCents, formatDate, getUTC } from '@missionlane/js-utils';
import { ReactElement } from 'react';
import { useWarning } from '../WarningProvider';
import FallbackUI from 'components/GenericFallbacks/SectionFallbackUI';
import { DescriptionList } from '../../General/DescriptionList/DescriptionList';
import AccountDetailsPanel from './AccountDetailsPanel';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import {
  AccountSummaryDetailsFragment_balanceInfo,
  AccountSummaryDetailsFragment_paymentInfo,
  AccountSummaryDetailsFragment_pricingDetails,
} from '../types/AccountSummaryDetailsFragment';
import SecurityDeposit from './SecurityDeposit/SecurityDeposit';

export const ACCOUNT_SUMMARY_DETAILS_FRAGMENT = gql`
  fragment AccountSummaryDetailsFragment on Account {
    balanceInfo {
      availableCredit
      currentBalance
      pendingBalance
      statementBalance
    }
    paymentInfo {
      lastPaymentDate
      lastPaymentAmount
      lastStatementCloseDate
      nextStatementCloseDate
    }
    pricingDetails {
      creditLimit
    }
  }
`;

export function Unavailable() {
  return <span className="mustard">Unavailable</span>;
}

export function getAccountSummaryValue(
  value: number | undefined | null,
  type: 'percentage' | 'currency' = 'currency',
): string | ReactElement {
  useWarning(value);

  if (value === null || value === undefined) {
    return <Unavailable />;
  }

  if (type === 'percentage') {
    return `${value.toFixed(2)}%`;
  }

  return formatCents(value);
}

interface Props {
  balanceInfo?: AccountSummaryDetailsFragment_balanceInfo;
  paymentInfo?: AccountSummaryDetailsFragment_paymentInfo;
  pricingDetails?: AccountSummaryDetailsFragment_pricingDetails;
}

const AccountDetailsAccountSummary = ({
  balanceInfo,
  paymentInfo,
  pricingDetails,
}: Props) => {
  const { availableCredit, currentBalance, pendingBalance, statementBalance } =
    balanceInfo || {};
  const {
    lastPaymentDate,
    lastPaymentAmount,
    lastStatementCloseDate,
    nextStatementCloseDate,
  } = paymentInfo || {};
  const { creditLimit } = pricingDetails || {};

  return (
    <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
      <AccountDetailsPanel title="Account summary">
        <DescriptionList>
          <DescriptionList.Item
            label="Available credit"
            value={getAccountSummaryValue(availableCredit)}
          />
          <SecurityDeposit />
          <DescriptionList.Item
            label="Current balance"
            value={getAccountSummaryValue(currentBalance)}
          />
          <DescriptionList.Item
            label="Pending balance"
            value={getAccountSummaryValue(pendingBalance)}
          />
          <DescriptionList.Item
            label="Credit line"
            value={getAccountSummaryValue(creditLimit)}
          />
          <DescriptionList.Item
            label="Last payment"
            subTitle={lastPaymentDate && formatDate(getUTC(lastPaymentDate))}
            value={getAccountSummaryValue(lastPaymentAmount)}
          />
          <DescriptionList.Item
            label="Last statement balance"
            subTitle={
              lastStatementCloseDate
                ? `Closed on ${formatDate(getUTC(lastStatementCloseDate))}`
                : ''
            }
            value={getAccountSummaryValue(statementBalance)}
          />
          <DescriptionList.Item
            label="Next statement date"
            subTitle={
              nextStatementCloseDate ? (
                formatDate(getUTC(nextStatementCloseDate))
              ) : (
                <Unavailable />
              )
            }
            value=""
          />
        </DescriptionList>
      </AccountDetailsPanel>
    </BugsnagErrorBoundary>
  );
};

export default AccountDetailsAccountSummary;
