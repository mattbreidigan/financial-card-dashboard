import { gql, useQuery } from '@apollo/client';
import { Kard } from '@missionlane/react-shared-ui-library';
import { H4, Spacing } from '@missionlane/compass-ui';
import { useAccount } from 'components/Auth/AccountContext';
import React from 'react';
import ClipExperienceDetails from './ClipExperienceDetails/ClipExperienceDetails';
import ClipExperienceError from './ClipExperienceError';
import StatusIcon from './StatusIcon/StatusIcon';
import { useClipProgress } from './useClipProgress';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { mockOverlimitResponseData } from './mockClipResponseData';

const GET_ACCOUNT_SUMMARY_CREDIT_LIMIT_QUERY = gql`
  query GetAccountCreditLimitQuery($accountId: String!) {
    account(accountId: $accountId) {
      id
      pricingDetails {
        creditLimit
      }
    }
  }
`;

export default function ClipExperienceCard() {
  /*
  const {
    data: clipExperienceData,
    loading: clipExperienceDataLoading,
    error: clipExperienceDataError,
  } = useClipProgress();
  */

  const clipExperienceData = mockOverlimitResponseData;

  const { showClipExperience } = useFlags();

  /*
  const isOverlimitDeclined =
    clipExperienceData?.declineReasons?.find(
      (reason) => reason.reason === 'CLIP_EXPERIENCE_OVERLIMIT',
    ) && clipExperienceData?.experienceVersion === 2;

  const { accountId } = useAccount();
  const {
    data: creditLimitData,
    loading: creditLimitQueryLoading,
    error: creditLimitQueryError,
  } = useQuery(GET_ACCOUNT_SUMMARY_CREDIT_LIMIT_QUERY, {
    variables: { accountId },
    skip: !isOverlimitDeclined,
  });
  */

  if (
    showClipExperience &&
    clipExperienceData &&
    clipExperienceData.eligible === false
  ) {
    return null;
  }

  /*
  if (clipExperienceDataLoading || creditLimitQueryLoading) {
    return <>Loading</>;
  }

  if (clipExperienceDataError || creditLimitQueryError) {
    return (
      <Kard className="pa5 mb5 w-100">
        <H4 style={{ marginBottom: Spacing.xm }}>Credit Line Increase</H4>
        <ClipExperienceError />
      </Kard>
    );
  }
  */

  return (
    <Kard className="pa5 mb5 w-100">
      <H4 style={{ marginBottom: Spacing.xm }}>Credit Line Increase</H4>
      {clipExperienceData ? (
        <>
          <StatusIcon
            status={clipExperienceData.status}
            declineReasons={clipExperienceData.declineReasons}
            experienceVersion={clipExperienceData.experienceVersion}
          />
          <ClipExperienceDetails
            clipExperienceData={clipExperienceData}
            creditLimit={300}
          />
        </>
      ) : null}
    </Kard>
  );
}
