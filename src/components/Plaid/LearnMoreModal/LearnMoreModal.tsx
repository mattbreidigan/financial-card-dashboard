import { Modal, Button } from '@missionlane/react-shared-ui-library';
import plaidLogo from 'assets/plaidLogo.svg';
import './LearnMoreModal.css';

interface LearnMoreModalProps {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const LearnMoreModal: React.FC<LearnMoreModalProps> = ({ isOpen, setOpen }) => {
  const closeModal = () => setOpen(false);
  return (
    <Modal
      className="LearnMoreModal"
      isOpen={isOpen}
      onClose={closeModal}
      appElement={document.getElementById('app')}
    >
      <div className="LearnMoreModal_body">
        <img src={plaidLogo} alt="Plaid logo" />
        <p>
          Plaid is a free and secure service that easily connects your bank to
          your Mission Lane account.
        </p>
        <p>
          Paying from a Plaid-linked bank account helps us verify your balance
          to make sure there&apos;s enough to cover your payment.
        </p>
        <p>
          If you have enough funds, your payment will process immediately—which
          makes your credit become available faster.
        </p>
        <Button className="LearnMoreModal_button" onClick={closeModal}>
          Got it!
        </Button>
      </div>
    </Modal>
  );
};

export default LearnMoreModal;
