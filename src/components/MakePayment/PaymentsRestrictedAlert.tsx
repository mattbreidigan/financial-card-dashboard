import ModalAlert from 'components/General/ModalAlert';
import SupportPhoneLink from 'components/General/SupportPhoneLink';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isChargedOff: boolean;
}

const PaymentsRestrictedAlert = ({ isOpen, onClose, isChargedOff }: Props) => (
  <ModalAlert isOpen={isOpen} onClose={onClose}>
    <div className="f5 ink mb2">Can&rsquo;t access payments</div>
    <div className="blueDarkPrimary f6 fw1">
      Your access to payments is currently restricted. For assistance, contact
      support at{' '}
      <SupportPhoneLink
        shouldCallRecoveries={isChargedOff}
        feature="Payments Restricted Alert"
      />
      .
    </div>
  </ModalAlert>
);

export default PaymentsRestrictedAlert;
