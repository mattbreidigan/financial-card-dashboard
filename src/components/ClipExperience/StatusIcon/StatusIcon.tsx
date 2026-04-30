import { ClipExperienceStatusCode, DeclineReason } from '../types';
import Approved from '@svgs/approved.svg';
import DeclinedGoodStanding from '@svgs/declinedGoodStanding.svg';
import Disqualified from '@svgs/disqualified.svg';
import EvaluationPending from '@svgs/evaluationPending.svg';
import InProgress from '@svgs/inProgress.svg';
import Pending from '@svgs/pending.svg';
import Overlimit from '@svgs/overlimit.svg';
import React from 'react';
export interface StatusIconProps {
  status: ClipExperienceStatusCode;
  declineReasons?: DeclineReason[] | null;
  experienceVersion?: number | null;
}

const StatusIcon = ({
  status,
  declineReasons,
  experienceVersion,
}: StatusIconProps) => {
  const isOverlimitDeclined =
    declineReasons?.find(
      (reason) => reason.reason === 'CLIP_EXPERIENCE_OVERLIMIT',
    ) && experienceVersion === 2;
  switch (status) {
    case 'APPROVED':
      return <img src={Approved} alt="Approved" />;
    case 'EVALUATION_PENDING':
      return <img src={EvaluationPending} alt="EvaluationPending" />;
    case 'PENDING_PAYMENT':
      return <img src={Pending} alt="Pending" />;
    case 'OVERLIMIT':
    case 'DECLINED':
    case 'DISQUALIFIED':
      if (
        declineReasons?.find(
          (reason) => reason.reason === 'CLIP_EXPERIENCE_MISSED_PAYMENT',
        )
      ) {
        return <img src={Disqualified} alt="Disqualified" />;
      } else if (isOverlimitDeclined) {
        return <img src={Overlimit} alt="Overlimit" />;
      } else {
        return <img src={DeclinedGoodStanding} alt="DeclinedGoodStanding" />;
      }
    default:
      return <img src={InProgress} alt="InProgress" />;
  }
};

export default StatusIcon;
