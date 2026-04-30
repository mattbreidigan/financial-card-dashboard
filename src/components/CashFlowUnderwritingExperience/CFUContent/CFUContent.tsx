import { P3 } from '@missionlane/compass-ui';
import dayjs from 'dayjs';
import { CFUStatus } from '..';
import { AccountStandingInfoSection } from '../AccountStandingInfoSection/AccountStandingInfoSection';

interface CFUContentProps {
  evaluationStatus: string | null;
  offerExpirationDate: string | null;
  nextEvaluationDate: string | null;
}

const CFUContent = ({
  evaluationStatus,
  offerExpirationDate,
  nextEvaluationDate,
}: CFUContentProps) => {
  const formatWithYear = dayjs().year() < dayjs(nextEvaluationDate).year();
  const formattedNextEvaluationDate = dayjs(nextEvaluationDate).format(
    formatWithYear ? 'MMMM of YYYY' : 'MMMM',
  );

  switch (evaluationStatus) {
    case CFUStatus.INITIAL:
      return (
        <div className="mb4">
          <P3>
            Congrats on your recent line increase! To celebrate your success,{' '}
            <span className="ink b">
              we'll evaluate you for a bonus increase now if you link your bank
              account with Plaid.
            </span>
            <div className="mt4">
              {`Connect with Plaid by ${dayjs(offerExpirationDate).format(
                'MMMM D, YYYY,',
              )} and we'll email you an answer, likely within a day.`}
            </div>
          </P3>
        </div>
      );
    case CFUStatus.IN_PROGRESS:
      return (
        <P3>
          Thanks for linking your bank account with Plaid! We're evaluating your
          account for an extra increase now.{' '}
          <span className="ink b">
            We'll send you an email when we have an answer, most likely within a
            day.
          </span>
        </P3>
      );
    case CFUStatus.APPROVED:
      return (
        <P3>
          Congrats, you've earned an extra increase! You'll see your updated
          credit line reflected in your Account Details.
          <div className="mt4">
            Keep up the good work!
            <span className="ink b">
              {` Your next evaluation for a line increase is in ${formattedNextEvaluationDate}.`}
            </span>
          </div>
        </P3>
      );
    case CFUStatus.DECLINED:
      return (
        <>
          <P3>
            Your account wasn't in good standing during our evaluation, so we
            can't give you a bonus increase.
            <div className="mt4">
              But don't worry, your previous increase still applies and
              <span className="ink b">
                {` you'll have another evaluation for an increase in ${formattedNextEvaluationDate}.`}
              </span>
            </div>
          </P3>
          <AccountStandingInfoSection />
        </>
      );
    default:
      return null;
  }
};

export default CFUContent;
