import ModalAlert from 'components/General/ModalAlert';
import SupportPhoneLink from 'components/General/SupportPhoneLink';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isChargedOff: boolean;
}

const DontSeeScheduledPaymentsAlert = ({
  isOpen,
  onClose,
  isChargedOff,
}: Props) => (
  <ModalAlert isOpen={isOpen} onClose={onClose}>
    <div className="ink f6 fw1">
      <p>
        If you scheduled a payment or signed up for automatic payments on a
        previous version of our website or over the phone, it may not be
        reflected here.
      </p>
      <p>
        If you want to verify your payment is being processed before scheduling
        another one, please call us at{' '}
        <SupportPhoneLink
          shouldCallRecoveries={isChargedOff}
          feature="Don't See Scheduled Payments Alert"
        />{' '}
        between 9 a.m. and 8 p.m. ET, Monday through Friday.
      </p>
    </div>
  </ModalAlert>
);

export default DontSeeScheduledPaymentsAlert;
