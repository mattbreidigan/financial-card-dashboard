import { Notification } from '@missionlane/compass-ui';

export const COPY = {
  errorMessage:
    "We're sorry. Something went wrong. We failed to load your progress information.",
} as const;

const ClipExperienceError = () => (
  <Notification variant="inline" level="error">
    <>{COPY.errorMessage}</>
  </Notification>
);

export default ClipExperienceError;
