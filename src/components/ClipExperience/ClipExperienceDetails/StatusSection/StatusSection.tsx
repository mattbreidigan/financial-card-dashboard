import {
  ClipExperienceResponse,
  ClipExperienceStatusCode,
} from 'components/ClipExperience/types';
import React from 'react';
import ClipResultMessage from './ClipResultMessage/ClipResultMessage';
import PaymentCounter from './PaymentCounter/PaymentCounter';

const StatusSection = ({
  clipExperienceData,
  creditLimit,
}: {
  clipExperienceData: ClipExperienceResponse;
  creditLimit?: number;
}) => {
  const paymentCounterStatuses: ClipExperienceStatusCode[] = [
    'INITIAL',
    'IN_PROGRESS',
    'PENDING_PAYMENT',
    'EVALUATION_PENDING',
  ];

  return (
    <div>
      <div>
        {paymentCounterStatuses.includes(clipExperienceData.status) ? (
          <PaymentCounter
            status={clipExperienceData.status}
            completedPayments={clipExperienceData.completedPayments}
          />
        ) : (
          <ClipResultMessage
            status={clipExperienceData?.status}
            lineIncreaseAmount={clipExperienceData.lineIncreaseAmount}
            declineReasons={clipExperienceData.declineReasons}
            statement7EvaluationDate={
              clipExperienceData.evaluationDates?.statement7EvaluationDate
            }
            upcomingEvaluationDate={
              clipExperienceData.evaluationDates?.upcomingEvaluationDate
            }
            experienceVersion={clipExperienceData?.experienceVersion}
            creditLimit={creditLimit}
          />
        )}
      </div>
    </div>
  );
};

export default StatusSection;
