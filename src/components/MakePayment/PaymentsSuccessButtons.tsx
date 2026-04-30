import { Button } from '@missionlane/compass-ui';
import { useNavigate } from 'react-router-dom-v5-compat';
import { useAccountSummaryPath } from 'utils/hooks/useAccountSummaryPath';

export const PaymentsSuccessButtons: React.FC = ({ children }) => {
  const navigate = useNavigate();
  const summaryPath = useAccountSummaryPath();
  const onBackToSummary = () => navigate(summaryPath);

  return (
    <div className="flex justify-end mt4">
      {children}
      <Button
        variant="outlined"
        onPress={onBackToSummary}
        text="Back to dashboard"
      />
    </div>
  );
};
