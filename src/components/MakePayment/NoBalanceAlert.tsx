import ModalAlert from 'components/General/ModalAlert';
import SupportPhoneLink from 'components/General/SupportPhoneLink';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  isChargedOff: boolean;
}

const NoBalanceAlert = ({ isOpen, onClose, isChargedOff }: Props) => (
  <ModalAlert isOpen={isOpen} onClose={onClose}>
    <div className="f5 ink mb2">Can&rsquo;t make a payment</div>
    <div className="blueDarkPrimary f6 fw1">
      Guess what? You&rsquo;re all squared up! No balance and nothing due. If
      you need help, call us at{' '}
      <SupportPhoneLink
        shouldCallRecoveries={isChargedOff}
        feature="No Balance Alert"
      />
      .
    </div>
  </ModalAlert>
);

export default NoBalanceAlert;
