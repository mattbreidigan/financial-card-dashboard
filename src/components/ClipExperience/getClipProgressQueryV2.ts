import { gql } from '@apollo/client';

export const getClipProgressQueryV2 = gql`
  query GetClipProgressV2($accountId: String!) {
    clipProgressV2(accountId: $accountId) {
      eligible
      status
      completedPayments
      lineIncreaseAmount
      evaluationDates {
        upcomingEvaluationDate
        futureEvaluationDate
      }
      declineReasons {
        reason
        description
      }
      trackerItems {
        type
        statementNumber
        date
        paymentStatus
        status
      }
      currentStatementNumber
      experienceVersion
    }
  }
`;
