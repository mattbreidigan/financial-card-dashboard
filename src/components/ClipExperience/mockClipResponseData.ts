import { getAccountCreditLimitQuery } from './getAccountCreditLimitQuery';
import { ClipExperienceResponse } from './types';
// import { GetClipProgressV2Query } from '@graphql';

/**
 * To use for feature testing until backend is finished & hooked-up.
 */
// TODO: on V2 use GetClipProgressV2Query instead of ClipExperienceResponse
export const mockResponseData: ClipExperienceResponse = {
  eligible: true,
  status: 'IN_PROGRESS',
  completedPayments: 2,
  lineIncreaseAmount: null,
  declineReasons: null,
  currentStatementNumber: 4,
  evaluationDates: {
    statement7EvaluationDate: '2022-10-27',
    statement11EvaluationDate: '2023-02-27',
  },
  payments: [
    {
      statementNumber: 1,
      dueDate: '2022-05-20',
      paymentStatus: 'COMPLETE',
    },
    {
      statementNumber: 2,
      dueDate: '2022-06-20',
      paymentStatus: 'COMPLETE',
    },
    {
      statementNumber: 3,
      dueDate: '2022-07-20',
      paymentStatus: 'COMPLETE',
    },
    {
      statementNumber: 4,
      dueDate: '2022-08-20',
      paymentStatus: 'UPCOMING',
    },
    {
      statementNumber: 5,
      dueDate: '2022-09-20',
      paymentStatus: 'FUTURE',
    },
    {
      statementNumber: 6,
      dueDate: '2022-10-20',
      paymentStatus: 'FUTURE',
    },
  ],
  trackerItems: [
    {
      statementNumber: 1,
      date: '2022-05-20',
      paymentStatus: 'COMPLETE',
      type: 'PAYMENT',
    },
    {
      statementNumber: 2,
      date: '2022-06-20',
      paymentStatus: 'COMPLETE',
      type: 'PAYMENT',
    },
    {
      statementNumber: 3,
      date: '2022-07-20',
      paymentStatus: 'COMPLETE',
      type: 'EVALUATION',
    },
    {
      statementNumber: 4,
      date: '2022-08-20',
      paymentStatus: 'UPCOMING',
      type: 'EVALUATION',
    },
    {
      statementNumber: 5,
      date: '2022-09-20',
      paymentStatus: 'FUTURE',
      type: 'EVALUATION',
    },
    {
      statementNumber: 6,
      date: '2022-10-20',
      paymentStatus: 'FUTURE',
      type: 'EVALUATION',
    },
  ],
};

export const mockOverlimitResponseData: ClipExperienceResponse = {
  eligible: true,
  status: 'OVERLIMIT',
  experienceVersion: 2,
  completedPayments: 6,
  lineIncreaseAmount: null,
  evaluationDates: {
    upcomingEvaluationDate: '2023-02-20',
    futureEvaluationDate: '2023-05-20',
    statement11EvaluationDate: '2023-02-27',
  },
  declineReasons: [
    {
      reason: 'CLIP_EXPERIENCE_OVERLIMIT',
      description: 'Account was overlimit at statement 7.',
    },
    {
      reason: 'CLIP_EXPERIENCE_GOOD_STANDING',
      description: 'Not in good standing.',
    },
  ],
  trackerItems: [
    {
      type: 'PAYMENT',
      statementNumber: 1,
      date: '2022-08-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'PAYMENT',
      statementNumber: 2,
      date: '2022-09-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'PAYMENT',
      statementNumber: 3,
      date: '2022-10-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'PAYMENT',
      statementNumber: 4,
      date: '2022-11-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'PAYMENT',
      statementNumber: 5,
      date: '2022-12-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'PAYMENT',
      statementNumber: 6,
      date: '2023-01-15',
      paymentStatus: 'COMPLETE',
      status: null,
    },
    {
      type: 'EVALUATION',
      statementNumber: 7,
      date: '2023-01-25',
      paymentStatus: null,
      status: 'OVERLIMIT',
    },
    {
      type: 'PAYMENT',
      statementNumber: 7,
      date: '2023-02-15',
      paymentStatus: 'UPCOMING',
      status: null,
    },
    {
      type: 'EVALUATION',
      statementNumber: 8,
      date: '2023-02-20',
      paymentStatus: null,
      status: 'UPCOMING',
    },
  ],
  currentStatementNumber: 7,
};

export const creditLimitQueryMockedResponse = {
  request: {
    query: getAccountCreditLimitQuery,
    variables: { accountId: '1' },
  },
  result: {
    data: {
      account: {
        id: '1',
        pricingDetails: {
          creditLimit: 3000,
        },
      },
    },
  },
};
