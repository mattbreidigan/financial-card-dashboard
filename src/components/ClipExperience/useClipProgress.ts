import { useEffect, useMemo } from 'react';
import { ApolloError, useLazyQuery } from '@apollo/client';

import { getClipProgressQueryV2 } from './getClipProgressQueryV2';
import { ClipExperienceResponse } from './types';
import { mapClipExperienceData } from './mapClipExperienceData';
import { useAccount } from 'components/Auth/AccountContext';
import { useFlags } from 'launchdarkly-react-client-sdk';

type UseClipProgress = {
  loading: boolean;
  data?: ClipExperienceResponse;
  error?: ApolloError | boolean;
};

/**
 * @description
 * This hook is used to fetch the clip progress data for the Clip Experience.
 * It will return the data from the Clip Progress V2 query if the
 * `show-clip-overlimit-experience` flag is enabled, otherwise it will return
 * the data from the Clip Progress query.
 * @param {UseClipProgressOptions} options - The options for the hook.
 * @returns {UseClipProgress} - The clip progress data, loading state, or error state.
 */
export const useClipProgress = (): UseClipProgress => {
  const { accountId } = useAccount();

  const [fetchClipProgressQueryV2, clipProgressResultV2] = useLazyQuery(
    getClipProgressQueryV2,
    {
      variables: { accountId },
    },
  );

  const { showClipExperience } = useFlags();

  const { data, error, loading } = useMemo(() => {
    if (!showClipExperience) {
      return {
        data: undefined,
        loading: false,
        error: undefined,
      };
    }

    const nextData = mapClipExperienceData(
      clipProgressResultV2.data?.clipProgressV2 as UseClipProgress['data'],
      true,
    );

    return {
      data: nextData,
      loading: clipProgressResultV2.loading,
      error: clipProgressResultV2.error,
    };
  }, [
    clipProgressResultV2.data?.clipProgressV2,
    clipProgressResultV2.error,
    clipProgressResultV2.loading,
    showClipExperience,
  ]);

  useEffect(() => {
    if (!showClipExperience) return;

    fetchClipProgressQueryV2();
  }, [fetchClipProgressQueryV2, showClipExperience]);

  const clipError = !data || !data.status;

  return {
    error: error || clipError,
    data,
    loading,
  };
};
