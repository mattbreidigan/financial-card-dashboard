import { Button, Spacer } from '@missionlane/compass-ui';
import { MemoryRouter, useNavigate } from 'react-router-dom-v5-compat';
import { TrackService } from 'services';

interface Props {
  onSubmit: () => void;
  disabled?: boolean;
  text: string;
}

const MockedPaymentConfirmationButtons = ({
  onSubmit,
  disabled,
  text,
}: Props) => {
  const navigate = useNavigate();
  const trackingName = text.toLowerCase();

  function onCancel() {
    TrackService.click(`Cancel ${trackingName}`);
    navigate('../payments');
  }

  function handleSubmit() {
    TrackService.click(`Submit ${trackingName}`);
    onSubmit();
  }

  return (
    <div className="flex flex-column flex-row-ns justify-end-ns">
      <div className="flex order-1 order-0-ns justify-center">
        <Button variant="text" onPress={onCancel} text="Cancel" />
        <Spacer size="s" direction="horizontal" />
      </div>
      <div className="order-0 order-1-ns">
        <Button onPress={handleSubmit} disabled={disabled} text={text} />
      </div>
    </div>
  );
};

export const PaymentConfirmationButtons = (props: Props) => (
  <MemoryRouter>
    <MockedPaymentConfirmationButtons {...props} />
  </MemoryRouter>
);
