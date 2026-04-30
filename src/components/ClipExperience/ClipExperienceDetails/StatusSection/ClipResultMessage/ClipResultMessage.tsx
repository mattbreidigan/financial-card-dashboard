import { View } from 'react-native';
import { ClipExperienceStatusCode, DeclineReason } from '../../../types';
import dayjs from 'dayjs';
import { H2, P2, Spacing, B } from '@missionlane/compass-ui';
import { formatUSD } from 'utils/formatters';

export interface ClipResultMessageProps {
  status: ClipExperienceStatusCode;
  declineReasons: DeclineReason[] | null;
  lineIncreaseAmount: number | null;
  statement7EvaluationDate?: string;
  upcomingEvaluationDate?: string;
  experienceVersion?: number | null;
  creditLimit?: number;
}

const ClipResultMessage = ({
  status,
  declineReasons,
  lineIncreaseAmount,
  statement7EvaluationDate,
  upcomingEvaluationDate,
  experienceVersion,
  creditLimit,
}: ClipResultMessageProps) => {
  const onDetailsScreen = false;

  const getMessageText = () => {
    switch (status) {
      case 'APPROVED':
        return (
          <>
            <H2 style={[styles.bottomSpacing, styles.mainMessage]}>
              You've earned a{'\n'}
              <H2 color="green">${lineIncreaseAmount}</H2> line{'\n'}increase!
            </H2>
            <P2 style={styles.subMessage}>
              <B>
                <B color="ink">Congratulations!</B> Your hard work increased
                your line, which you'll see reflected in your Account Details.
              </B>
            </P2>
          </>
        );
      case 'OVERLIMIT':
      case 'DECLINED':
      case 'DISQUALIFIED': {
        let subMessage;
        const isOverlimitDeclined =
          declineReasons?.find(
            (reason) => reason.reason === 'CLIP_EXPERIENCE_OVERLIMIT',
          ) && experienceVersion === 2;
        let title = (
          <>
            We can't{'\n'}increase your {'\n'}line right now.
          </>
        );
        let hasBoldWrapper = true;
        if (
          declineReasons?.find(
            (reason) => reason.reason === 'CLIP_EXPERIENCE_MISSED_PAYMENT',
          )
        ) {
          subMessage = `You've missed one of your first 6 payments, so we can't offer you an increase in ${dayjs(
            statement7EvaluationDate,
          ).format('MMMM')}.`;
        } else if (isOverlimitDeclined) {
          hasBoldWrapper = false;
          const upcomingDate = dayjs(upcomingEvaluationDate).format('MM/DD');
          title = (
            <>You’ve got another line increase opportunity on {upcomingDate}</>
          );
          subMessage = (
            <>
              Bring your account{' '}
              <B>under your {formatUSD(`${creditLimit}`)} credit limit</B> and
              you could be eligible for a line increase. We’ll evaluate you
              again on {upcomingDate}.
            </>
          );
        } else {
          subMessage = `You've paid on time, but your account ${
            experienceVersion === 2
              ? 'was either not in good standing during our evaluation or your card had not been used.'
              : "wasn't in good standing during our evaluation."
          }${
            onDetailsScreen
              ? ` Please scroll down to the good standing${
                  experienceVersion === 2 ? ' and card use' : ''
                } criteria for details.`
              : ''
          }`;
        }
        return (
          <>
            <H2 style={[styles.bottomSpacing, styles.mainMessage]}>{title}</H2>
            <P2 style={styles.subMessage}>
              {hasBoldWrapper ? <B>{subMessage}</B> : subMessage}
            </P2>
          </>
        );
      }
    }
  };

  return <div>{getMessageText()}</div>;
};

const styles = {
  subMessage: {
    marginBottom: 0,
    marginTop: `${Spacing.xs}px`,
  },
  bottomSpacing: {
    marginBottom: `${Spacing.s}px`,
  },
  mainMessage: {
    maxWidth: '60%',
  },
};

export default ClipResultMessage;
