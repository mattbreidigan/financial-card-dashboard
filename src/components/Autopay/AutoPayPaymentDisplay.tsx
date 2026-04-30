import dayjs from 'dayjs';
import {
  KeyValueTable,
  KeyValueTBody,
  KeyValueTD,
  KeyValueTH,
  KeyValueTR,
} from '@missionlane/react-shared-ui-library';
import { formatCents } from '@missionlane/js-utils';
import { getOrdinalFromDayOfMonth } from 'utils/getOrdinalDate';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { PaymentType, IssuanceState } from 'graphql/globalTypes';
import { GET_ACTIVE_CARD_STATUS } from './queries';
import { AutopayFields_fundingAccount } from 'queries/types/AutopayFields';
import LoadingSpinner from 'components/General/LoadingSpinner';

const getAmountDisplay = (amount: number, paymentType: PaymentType) => {
  switch (paymentType) {
    case PaymentType.MONTHLY_FIXED:
      return formatCents(amount);
    case PaymentType.MONTHLY_STATEMENT_BALANCE:
      return 'Statement balance';
    case PaymentType.MONTHLY_MINIMUM:
      return 'Minimum payment';
    default:
      return undefined;
  }
};

interface Props {
  amount: number;
  paymentType: PaymentType;
  dayOfMonth: number;
  fundingAccount: Pick<
    AutopayFields_fundingAccount,
    'bankName' | 'numberLast4'
  >;
  paymentDateLabel?: string;
  firstPaymentDate?: string | null;
}

const AutoPayPaymentDisplay = ({
  amount,
  paymentType,
  firstPaymentDate,
  dayOfMonth,
  paymentDateLabel,
  fundingAccount,
}: Props) => {
  const { data, error, loading } = useAccountIdQuery(GET_ACTIVE_CARD_STATUS);

  if (loading) return <LoadingSpinner />;

  if (error) {
    return <GenericFallbackFull />;
  }

  const activated =
    data?.account?.cardDetails?.issuanceState === IssuanceState.ACTIVATED;

  return (
    <blockquote className="pl3 f6 bl bw2 b--washed-ink ml0 mv4">
      <KeyValueTable>
        <KeyValueTBody>
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">Amount</KeyValueTH>
            <KeyValueTD>{getAmountDisplay(amount, paymentType)}</KeyValueTD>
          </KeyValueTR>
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">Recurring</KeyValueTH>
            <KeyValueTD>{`${getOrdinalFromDayOfMonth(
              dayOfMonth,
            )} of each month`}</KeyValueTD>
          </KeyValueTR>
          {firstPaymentDate && activated && (
            <KeyValueTR>
              <KeyValueTH className="f6 v-top">{paymentDateLabel}</KeyValueTH>
              <KeyValueTD>
                {dayjs(firstPaymentDate).format('ddd, MMM D, YYYY')}
              </KeyValueTD>
            </KeyValueTR>
          )}
          <KeyValueTR>
            <KeyValueTH className="f6 v-top">From</KeyValueTH>
            <KeyValueTD>
              {fundingAccount?.bankName}
              <br />
              (••••{fundingAccount?.numberLast4})
            </KeyValueTD>
          </KeyValueTR>
        </KeyValueTBody>
      </KeyValueTable>
    </blockquote>
  );
};

export default AutoPayPaymentDisplay;
