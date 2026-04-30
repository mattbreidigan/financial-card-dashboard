import React from 'react';
import { ClipExperienceResponse } from '../types';
import ClipExperienceMessage from './ClipExperienceMessage/ClipExperienceMessage';
import StatusSection from './StatusSection/StatusSection';
export interface ClipExperienceDetailsProps {
  clipExperienceData: ClipExperienceResponse;
  creditLimit?: number;
}
const ClipExperienceDetails = ({
  clipExperienceData,
  creditLimit,
}: ClipExperienceDetailsProps) => {
  const onDetailsScreen = false;
  const isOverlimitDeclined =
    clipExperienceData?.declineReasons?.find(
      (reason) => reason.reason === 'CLIP_EXPERIENCE_OVERLIMIT',
    ) && clipExperienceData.experienceVersion === 2;
  const hideDivider = isOverlimitDeclined && !onDetailsScreen;

  return (
    <div>
      <StatusSection
        clipExperienceData={clipExperienceData}
        creditLimit={creditLimit}
      />
      {!hideDivider ? <div /> : null}
      <ClipExperienceMessage
        status={clipExperienceData?.status}
        evaluationDates={clipExperienceData?.evaluationDates}
        experienceVersion={clipExperienceData?.experienceVersion}
      />
    </div>
  );
};

export default ClipExperienceDetails;
