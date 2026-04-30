import cx from 'classnames';
import {
  KeyValueTable,
  KeyValueTBody,
  KeyValueTD,
  KeyValueTH,
  KeyValueTR,
} from '@missionlane/react-shared-ui-library';
import { formatCents } from '@missionlane/js-utils';
import dayjs from 'dayjs';
import { PaymentMethodName } from 'components/Pay/Pay';
import { FundingAccounts_fundingAccounts } from 'queries/types/FundingAccounts';

interface Props {
  amount: number;
  className?: string;
  isImmediate?: boolean;
  paymentDate?: string | null;
  fundingAccount?: FundingAccounts_fundingAccounts;
  paymentMethod?: PaymentMethodName;
}

function getPaymentMethodNameString(name?: PaymentMethodName) {
  switch (name) {
    case PaymentMethodName.ACH:
      return 'Bank Account';
    case PaymentMethodName.DEBIT_CARD:
      return 'Debit Card';
    default:
      return 'Unknown Source';
  }
}

const PaymentDisplay = ({
  amount,
  className,
  paymentDate,
  fundingAccount,
  isImmediate,
  paymentMethod,
}: Props) => {
  const formattedPaymentDate = paymentDate
    ? dayjs(paymentDate).format('dddd, MM/DD/YY')
    : '';

  return (
    <blockquote className={cx('pl3 bl bw2 f6 ink b--washed-ink', className)}>
      <KeyValueTable>
        <KeyValueTBody>
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">Amount</KeyValueTH>
            <KeyValueTD>{formatCents(amount)}</KeyValueTD>
          </KeyValueTR>
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">From</KeyValueTH>
            <KeyValueTD>
              {fundingAccount ? (
                <>
                  {fundingAccount.bankName}
                  <br />
                  (••••
                  {fundingAccount.numberLast4})
                </>
              ) : (
                getPaymentMethodNameString(paymentMethod)
              )}
            </KeyValueTD>
          </KeyValueTR>
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">When</KeyValueTH>
            <KeyValueTD>
              {isImmediate ? 'Immediately' : formattedPaymentDate}
            </KeyValueTD>
          </KeyValueTR>
        </KeyValueTBody>
      </KeyValueTable>
    </blockquote>
  );
};

export default PaymentDisplay;
