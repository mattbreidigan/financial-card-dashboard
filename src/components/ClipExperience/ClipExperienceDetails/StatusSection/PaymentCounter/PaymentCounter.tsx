import { B, H1, Icon, P1, P2, Spacing } from '@missionlane/compass-ui';
import { ClipExperienceStatusCode } from '../../../types';

export interface PaymentCounterProps {
  status: ClipExperienceStatusCode;
  completedPayments: number;
}

const PaymentCounter = ({ status, completedPayments }: PaymentCounterProps) => {
  let encouragementMessage: string | null = '';
  switch (completedPayments) {
    case 3:
      encouragementMessage = 'Halfway there!';
      break;
    case 6:
      encouragementMessage = 'Great work!';
      break;
    case 1:
    case 2:
    case 4:
    case 5:
      encouragementMessage = 'Keep it up!';
      break;
    default:
      encouragementMessage = null;
      break;
  }

  return (
    <div style={status === 'INITIAL' ? styles.addedPadding : {}}>
      <H1 style={styles.counterText}>
        {completedPayments} <H1 color="inkLight">/</H1> 6
      </H1>
      <P2 style={styles.subText}>
        <B>Consecutive payments</B>
      </P2>
      {encouragementMessage && (
        <P1 style={styles.subText} color="ink">
          <B>{encouragementMessage}</B>
        </P1>
      )}
      {status === 'PENDING_PAYMENT' && (
        <div
          style={{
            flexDirection: 'row',
            marginTop: `${Spacing.s}px`,
          }}
        >
          <Icon
            name="alertCircle"
            color="mustard"
            size="s"
            style={styles.iconStyle}
          />
          <P2
            style={[styles.subText, styles.pendingPaymentText]}
            color="mustard"
          >
            Your recent payment is <B>pending until tomorrow</B>. The tracker
            will update once it clears.
          </P2>
        </div>
      )}
    </div>
  );
};

const styles = {
  counterText: {
    color: 'black',
    marginBottom: `${Spacing.xs}px`,
  },
  subText: {
    marginVertical: 0,
  },
  pendingPaymentText: {
    marginLeft: `${Spacing.xs}px`,
    marginVertical: 0,
  },
  iconStyle: {
    marginTop: `${Spacing.xs}px`,
  },
  addedPadding: {
    paddingTop: `${Spacing.xm}px`,
  },
};

export default PaymentCounter;
