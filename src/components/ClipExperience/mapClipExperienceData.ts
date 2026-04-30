import {
  TrackerItem,
  DeclineReason,
  ClipExperienceStatusCode,
  ClipExperienceResponse,
} from './types';

const getTrackerItems = (
  items?: TrackerItem[],
  showOverlimitExperience?: boolean,
) => {
  if (showOverlimitExperience === undefined) {
    return items;
  }

  const overlimitItemIdx = items?.findIndex(
    (item) => item.status === 'OVERLIMIT',
  );

  if (showOverlimitExperience || !overlimitItemIdx || overlimitItemIdx === -1) {
    return items;
  }

  return items
    ?.filter((_, i) => i <= overlimitItemIdx)
    ?.map((item, i) => {
      if (overlimitItemIdx === i) {
        const nextItem: TrackerItem = {
          ...item,
          status: 'DECLINED',
        };

        return nextItem;
      }

      return item;
    });
};

const getDeclineReasons = (
  reasons?: DeclineReason[] | null,
  showOverlimitExperience?: boolean,
) => {
  if (showOverlimitExperience === undefined || !reasons) {
    return null;
  }

  if (showOverlimitExperience) {
    return reasons;
  }

  return reasons.filter(
    (reason) => reason.reason !== 'CLIP_EXPERIENCE_OVERLIMIT',
  );
};

const getStatus = (
  status: ClipExperienceStatusCode,
  showOverlimitExperience?: boolean,
) => {
  if (showOverlimitExperience === undefined || showOverlimitExperience) {
    return status;
  }

  if (status === 'OVERLIMIT') {
    return 'DECLINED';
  }

  return status;
};

/**
 * @description
 * This function maps clip experience data based on the api version used and show overlimit experience flag status.
 * When the overlimit is disabled but the clip experience is enabled, we re-map overlimit data to declined due to lack of good standing content.
 * @param {ClipExperienceResponse} data - clip data
 * @param {boolean} showOverlimitExperience boolean representing whether or not overlimit is enabled
 * @returns {ClipExperienceResponse} - the remapped clip response data
 */
export const mapClipExperienceData = (
  data?: ClipExperienceResponse,
  showOverlimitExperience?: boolean,
): ClipExperienceResponse | undefined => {
  if (!data) return;

  return {
    ...data,
    status: getStatus(data.status, showOverlimitExperience),
    declineReasons: getDeclineReasons(
      data.declineReasons,
      showOverlimitExperience,
    ),
    trackerItems: getTrackerItems(data.trackerItems, showOverlimitExperience),
  };
};
