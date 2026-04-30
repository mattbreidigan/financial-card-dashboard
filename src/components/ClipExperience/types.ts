export type ClipExperienceResponse = {
  eligible: boolean;
  status: ClipExperienceStatusCode;
  completedPayments: number;
  lineIncreaseAmount: number | null;
  currentStatementNumber: number | null;
  evaluationDates: EvaluationDates | null;
  declineReasons: DeclineReason[] | null;
  payments?: Array<TrackerItem>; // Remove after V2
  // V2 Additional Fields
  overlimitAmount?: string | null;
  trackerItems?: Array<TrackerItem>;
  experienceVersion?: number | null;
};

export type TrackerItem = {
  dueDate?: string; // Remove after V2
  statementNumber: number;
  paymentStatus: PaymentStatusCode | null; // TODO: V2 - not required
  // V2 Additional Fields
  date?: string; // TODO: V2 - required
  type?: 'PAYMENT' | 'EVALUATION'; // TODO: V2 - required
  status?: EvaluationStatusCode | null;
};

export type EvaluationDates = {
  statement7EvaluationDate?: string; // Remove after V2
  statement11EvaluationDate?: string; // Remove after V2
  // V2 Additional Fields
  upcomingEvaluationDate?: string;
  futureEvaluationDate?: string;
};

export type DeclineReason = {
  reason: DeclineReasonCode;
  description: string;
};

export type ClipExperienceStatusCode =
  | 'INITIAL'
  | 'IN_PROGRESS'
  | 'EVALUATION_PENDING'
  | 'PENDING_PAYMENT'
  | 'DISQUALIFIED'
  | 'DECLINED'
  | 'APPROVED'
  | 'OVERLIMIT';

export type PaymentStatusCode =
  | 'COMPLETE'
  | 'UPCOMING'
  | 'FUTURE'
  | 'PENDING'
  | 'MISSED'
  | 'DISABLED';

export type EvaluationStatusCode =
  | 'OVERLIMIT'
  | 'APPROVED'
  | 'DECLINED'
  | 'UPCOMING';

export type DeclineReasonCode =
  | 'CLIP_EXPERIENCE_MISSED_PAYMENT'
  | 'CLIP_EXPERIENCE_GOOD_STANDING'
  | 'CLIP_EXPERIENCE_OVERLIMIT';
