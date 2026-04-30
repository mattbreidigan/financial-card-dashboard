import { Button } from '@missionlane/compass-ui';
import { MemoryRouter, useNavigate } from 'react-router-dom-v5-compat';

export const MockedPaymentsSuccessButtons: React.FC = ({ children }) => {
  const navigate = useNavigate();
  const onBackToPayments = () => navigate('../payments');

  return (
    <div className="flex justify-end mt4">
      {children}
      <Button
        variant="outlined"
        onPress={onBackToPayments}
        text="Back to payments"
      />
    </div>
  );
};

export const PaymentsSuccessButtons: React.FC = (props) => (
  <MemoryRouter>
    <MockedPaymentsSuccessButtons {...props} />
  </MemoryRouter>
);
