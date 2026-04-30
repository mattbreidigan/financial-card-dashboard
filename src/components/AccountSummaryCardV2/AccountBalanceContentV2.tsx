import { H2, H3, Notification, P2 } from '@missionlane/compass-ui';
import { formatCents } from '@missionlane/js-utils';
import { RtfTreatment } from 'components/AccountInformation/types';
import AnimatedCurrency from 'components/AnimatedCurrency';

export interface AccountBalanceContentV2Props {
  currentBalance: number;
  availableCredit: number;
  rtfTreatment?: RtfTreatment;
  isPastDue?: boolean;
}

const AccountBalanceContentV2 = ({
  currentBalance,
  availableCredit,
  rtfTreatment,
  isPastDue,
}: AccountBalanceContentV2Props) => {
  return (
    <>
      <div className="flex items-end justify-between w-100">
        <div className="flex flex-column">
          <H2>{formatCents(currentBalance)}</H2>
          <P2 style={styles.label}>Current balance</P2>
        </div>
        <div className="flex flex-column tr">
          <H3 style={styles.availableAmount}>
            <AnimatedCurrency
              targetValue={!isPastDue ? availableCredit : 0.0}
            />
          </H3>
          <P2 style={styles.label}>Available to spend</P2>
        </div>
        {rtfTreatment === 'INSTANT' && (
          <Notification variant="inline" level="info">
            Your current balance will update after your payment processes.
          </Notification>
        )}
      </div>
    </>
  );
};

export default AccountBalanceContentV2;

const styles = {
  label: {
    margin: 0,
  },
  availableAmount: {
    display: undefined,
  },
};
