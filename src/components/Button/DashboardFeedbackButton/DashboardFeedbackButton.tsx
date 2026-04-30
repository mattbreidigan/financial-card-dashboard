import { FeedbackButton } from '@missionlane/react-shared-ui-library';
import { ButtonHTMLAttributes, ReactElement } from 'react';

interface DashboardFeedbackButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  defaultText: string;
  isActing: boolean;
  actingText: string;
  isSuccess: boolean;
  sucessText: string;
}

/**
 * @deprecated Please use a contained Button from compass-ui instead 
 * https://main--6203dc04adfe09003a544085.chromatic.com/?path=/docs/components-button-contained-button--default#loading 
 * */
function DashboardFeedbackButton({
  disabled,
  ...rest
}: DashboardFeedbackButtonProps): ReactElement {
  return (
    <span data-testid="dashboard-feedback-button" translate="no">
      <FeedbackButton
        style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
        disabled={disabled}
        {...rest}
      />
    </span>
  );
}

export default DashboardFeedbackButton;
