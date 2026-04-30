import {
  Errors,
  MoneyInput,
  SelectableList,
  SelectableListItem,
  SelectableListSection,
} from '@missionlane/react-shared-ui-library';
import getCentsFromCurrencyString from 'utils/getCentsFromCurrencyString';
import { PaymentType } from 'graphql/globalTypes';
import { useState } from 'react';

const fixedAmountWarning = (selected?: PaymentType, amount?: string) => {
  if (selected !== PaymentType.MONTHLY_FIXED) {
    return null;
  }

  const amountDisplay = amount ? `($${amount})` : '';

  return (
    <div className="f6 bg-washed-yellow pa3 mt2 mb3 tl light-ink">
      If your fixed payment amount {amountDisplay} is less than your minimum
      payment due, we&rsquo;ll round up so you can meet the minimum payment.
    </div>
  );
};

interface Props {
  className?: string;
  amount?: number;
  error?: string;
  onAmountChange: (amount: number | undefined) => void;
  onPaymentTypeChange: (paymentType: PaymentType) => void;
  selected?: PaymentType;
}

const AutoPayAmount = ({
  className,
  amount,
  selected,
  error,
  onPaymentTypeChange,
  onAmountChange,
}: Props) => {
  const [displayAmount, setDisplayAmount] = useState<string>(
    amount ? amount.toFixed(2) : '',
  );

  const handlePaymentTypeChange = (id: PaymentType) => {
    if (id === selected) {
      return;
    }
    onPaymentTypeChange(id);
    setDisplayAmount('');
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // display amount is used to show the formatted currency string with
    // commas and decimals
    setDisplayAmount(value);

    const cents = getCentsFromCurrencyString(value);
    onAmountChange(cents);
  };

  return (
    <div className={className}>
      <Errors errors={[error]}>
        <SelectableList onChange={handlePaymentTypeChange} selected={selected}>
          <SelectableListItem id={PaymentType.MONTHLY_MINIMUM}>
            <SelectableListSection title="Minimum payment"></SelectableListSection>
          </SelectableListItem>
          <SelectableListItem id={PaymentType.MONTHLY_STATEMENT_BALANCE}>
            <SelectableListSection title="Statement balance"></SelectableListSection>
          </SelectableListItem>
          <SelectableListItem id={PaymentType.MONTHLY_FIXED}>
            <SelectableListSection title="Fixed amount">
              <MoneyInput
                onChange={handleAmountChange}
                maxValue={4999.99}
                value={displayAmount}
                className="mt2 bg-white"
                name="fixedAmount"
                allowCents={true}
                error={error}
                inputMode="decimal"
                placeholder="0.00"
              />
            </SelectableListSection>
          </SelectableListItem>
        </SelectableList>
        {fixedAmountWarning(selected, displayAmount)}
      </Errors>
    </div>
  );
};

export default AutoPayAmount;
