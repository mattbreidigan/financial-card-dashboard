import { ClipExperienceStatusCode, EvaluationDates } from '../../types';
import dayjs from 'dayjs';
import { P2, B } from '@missionlane/compass-ui';

export interface ClipExperienceMessageProps {
  status?: ClipExperienceStatusCode;
  evaluationDates: EvaluationDates | null;
  experienceVersion?: number | null;
}

const ClipExperienceMessage = ({
  status,
  evaluationDates,
  experienceVersion,
}: ClipExperienceMessageProps) => {
  const getMessageText = () => {
    switch (status) {
      case 'OVERLIMIT':
        return null;
      case 'DISQUALIFIED':
      case 'DECLINED':
      case 'APPROVED': {
        return (
          <P2 style={styles.messageStyle}>
            Keep <B color="ink">paying on time</B> - we'll evaluate your account
            for another increase in{' '}
            <B color="ink">
              {dayjs(evaluationDates?.statement11EvaluationDate).format('MMMM')}
            </B>
            .
          </P2>
        );
      }
      case 'EVALUATION_PENDING': {
        return (
          <P2 style={styles.messageStyle}>
            We'll <B color="ink">evaluate your account</B> for an increase soon!
            We'll email you and notify you in the app{' '}
            <B color="ink">
              around{' '}
              {dayjs(evaluationDates?.statement7EvaluationDate).format(
                'MMMM D',
              )}
            </B>
            .
          </P2>
        );
      }
      case 'INITIAL': {
        return (
          <P2 style={styles.messageStyle} color="ink">
            <B>
              {`To receive a line increase, you'll need to ${
                experienceVersion === 2 ? 'use your card, ' : ''
              }make your first 6 payments on time${
                experienceVersion === 2 ? ',' : ''
              } and keep your account in good standing.`}
            </B>
          </P2>
        );
      }
      default: {
        return (
          <P2 style={styles.messageStyle}>
            For an increase in{' '}
            <B color="ink">
              {dayjs(evaluationDates?.statement7EvaluationDate).format('MMMM')}
            </B>
            ,
            {`${
              experienceVersion === 2
                ? ' use your card, pay on time, '
                : ' keep paying on time '
            }and keep your account in `}
            <B color="ink">good standing</B>.
          </P2>
        );
      }
    }
  };

  return <div>{getMessageText()}</div>;
};

const styles = {
  messageStyle: {
    marginVertical: 0,
  },
};

export default ClipExperienceMessage;
