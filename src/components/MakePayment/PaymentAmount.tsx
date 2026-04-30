import React, { useState } from 'react';
import {
  Errors,
  MoneyInput,
  SelectableList,
  SelectableListItem,
  SelectableListSection,
} from '@missionlane/react-shared-ui-library';
import {
  formatCents,
  formatCentsConditional,
  getET,
  getUTC,
} from '@missionlane/js-utils';
import isPastDate from 'utils/isPastDate';
import getCentsFromCurrencyString from 'utils/getCentsFromCurrencyString';
import { PaymentType } from 'graphql/globalTypes';
import { MakePaymentQuery_account_paymentInfo } from './gql/types/MakePaymentQuery';
import { MakePaymentPaymentType } from './types';
import { gql, useQuery } from '@apollo/client';
import { useAccount } from 'components/Auth/AccountContext';
import { LoadingIndicator, Notification } from '@missionlane/compass-ui';
import { UpcomingPaymentsQuery_account_upcomingPayments } from './gql/types/UpcomingPaymentsQuery';
import maxPayment from 'utils/maxPayment';

interface Props {
  paymentInfo: MakePaymentQuery_account_paymentInfo;
  upcomingPayments?: UpcomingPaymentsQuery_account_upcomingPayments[];
  selected: MakePaymentPaymentType;
  amount: number;
  onChange: (id: PaymentType, amount: number | null) => void;
  className?: string;
}

export const BALANCE_INFO_QUERY = gql`
  query BalanceInfoQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      balanceInfo {
        currentBalance
        remainingStatementBalance
        statementBalance
      }
    }
  }
`;

const PaymentAmount = ({
  paymentInfo,
  upcomingPayments = [],
  selected,
  amount: currentAmount,
  onChange,
  className,
}: Props) => {
  const { accountId } = useAccount();
  const { data, loading } = useQuery(BALANCE_INFO_QUERY, {
    variables: { accountId },
  });

  const initialCustomAmount =
    selected === PaymentType.ONE_TIME_FIXED
      ? (currentAmount / 100).toFixed(2)
      : '';

  const [errors, setErrors] = useState<string[]>([]);
  const [helperText, setHelperText] = useState<string | undefined>();
  const [customAmount, setCustomAmount] = useState<string>(initialCustomAmount);

  const { minimumDue, printDueDate, nextStatementCloseDate } = paymentInfo;
  const { remainingStatementBalance, currentBalance, statementBalance } =
    data?.account?.balanceInfo || {};

  const showWarning =
    remainingStatementBalance === undefined ||
    currentBalance === undefined ||
    statementBalance === undefined;

  const paymentOptionValues = {
    [PaymentType.ONE_TIME_MINIMUM]: minimumDue,
    [PaymentType.ONE_TIME_STATEMENT_BALANCE]: remainingStatementBalance,
    [PaymentType.ONE_TIME_CURRENT_BALANCE]: currentBalance,
  };

  function handleChange(id: PaymentType) {
    if (id === selected) {
      return;
    }

    // reset the custom amount when selecting a different payment option
    setCustomAmount('');

    let amount =
      id === PaymentType.ONE_TIME_FIXED ? 0 : paymentOptionValues[id];

    if (!validateAmount(amount)) {
      amount = null;
    }
    onChange(id, amount);
  }

  function handleCustomAmountChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { value } = e.target;

    setCustomAmount(value);

    let cents: number | null = getCentsFromCurrencyString(value);

    if (!validateAmount(cents)) {
      cents = null;
    }

    onChange(PaymentType.ONE_TIME_FIXED, cents);
  }

  function validateAmount(amount: number) {
    let valid = true;
    let newErrors = [];
    let newHelperText = '';
    if (amount && amount < minimumDue) {
      newHelperText =
        'Note that this amount is not enough to cover your minimum payment due.';
    }
    const max = maxPayment(currentBalance, upcomingPayments);
    if (amount > max) {
      newErrors.push(
        `Your payment amount can't exceed ${formatCents(
          max,
        )}, which is your current balance of ${formatCents(
          currentBalance,
        )} minus other scheduled or pending payments.`,
      );
      valid = false;
    }

    setErrors(newErrors);
    setHelperText(newHelperText);
    return valid;
  }

  const statementBalanceTitle =
    remainingStatementBalance < statementBalance ||
    remainingStatementBalance === 0
      ? 'Remaining statement balance'
      : 'Statement balance';

  const flexLoading = (
    <div className="flex">
      <LoadingIndicator />
    </div>
  );

  return (
    <div className={className}>
      {!loading && showWarning && (
        <Notification level="warning">
          Some options are currently unavailable. We apologize for the
          inconvenience.
        </Notification>
      )}
      <Errors errors={errors}>
        <SelectableList
          onChange={handleChange}
          selected={selected}
          valid={!errors.length}
        >
          <SelectableListItem
            id={PaymentType.ONE_TIME_MINIMUM}
            disabled={
              isPastDate(getET(), nextStatementCloseDate) || minimumDue <= 0
            }
          >
            <SelectableListSection title="Minimum payment">
              {formatCentsConditional(minimumDue)}
              {printDueDate && (
                <>
                  &nbsp;due&nbsp;
                  {getUTC(printDueDate).format('MM/DD/YY')}
                  &nbsp;by 5:59 p.m. ET
                </>
              )}
            </SelectableListSection>
          </SelectableListItem>
          <SelectableListItem
            id={PaymentType.ONE_TIME_STATEMENT_BALANCE}
            disabled={
              loading ||
              remainingStatementBalance === undefined ||
              isPastDate(getET(), nextStatementCloseDate) ||
              remainingStatementBalance <= 0
            }
          >
            <SelectableListSection title={statementBalanceTitle}>
              {statementBalanceTitle === 'Remaining statement balance' && (
                <div>*Not adjusted for returned payments</div>
              )}
              {loading ? flexLoading : formatCents(remainingStatementBalance)}
            </SelectableListSection>
          </SelectableListItem>
          <SelectableListItem
            disabled={loading || currentBalance === undefined}
            id={PaymentType.ONE_TIME_CURRENT_BALANCE}
          >
            <SelectableListSection title="Current balance">
              {loading ? flexLoading : formatCents(currentBalance)}
            </SelectableListSection>
          </SelectableListItem>
          <SelectableListItem id={PaymentType.ONE_TIME_FIXED}>
            <SelectableListSection title="Pay another amount">
              <MoneyInput
                aria-label="Custom Amount"
                onChange={handleCustomAmountChange}
                value={customAmount}
                maxValue={999999.99}
                className="mt2 bg-white b--ink-10 ba"
                name="customAmount"
                allowCents={true}
                inputMode="decimal"
                placeholder="0.00"
              />
            </SelectableListSection>
          </SelectableListItem>
        </SelectableList>
        {helperText && <p className="db mv2 ink-50 sans-serif">{helperText}</p>}
      </Errors>
    </div>
  );
};

export default PaymentAmount;
