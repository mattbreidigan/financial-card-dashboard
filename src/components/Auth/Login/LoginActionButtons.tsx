import { LoginLink } from './LoginLink';
import DashboardFeedbackButton from 'components/Button/DashboardFeedbackButton/DashboardFeedbackButton';

interface LoginActionButtons {
  isSuccess: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
  disableSubmit?: boolean;
  submitButtonText?: string;
}

const LoginActionButtons = ({
  isSuccess,
  isSubmitting,
  onCancel,
  disableSubmit,
  submitButtonText,
}: LoginActionButtons) => {
  function handleCancel(e: React.MouseEvent) {
    e.preventDefault();
    onCancel();
  }

  return (
    <div className="flex pv3 justify-end items-center">
      <LoginLink onClick={handleCancel}>Cancel</LoginLink>
      <DashboardFeedbackButton
        className="ml4"
        defaultText={submitButtonText || 'Log In'}
        type="submit"
        actingText="Submitting..."
        isSuccess={isSuccess}
        sucessText="Success!"
        isActing={isSubmitting}
        disabled={disableSubmit}
      />
    </div>
  );
};

export default LoginActionButtons;
