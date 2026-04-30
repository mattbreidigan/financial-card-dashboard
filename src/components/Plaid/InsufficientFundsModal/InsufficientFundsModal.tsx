import { Modal, Button } from '@missionlane/react-shared-ui-library';
import './InsufficientFundsModal.css';
import errorPowerCable from 'assets/errorPowerCable.svg';

interface InsufficientFundsModalProps {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const InsufficientFundsModal: React.FC<InsufficientFundsModalProps> = ({
  isOpen,
  setOpen,
}) => {
  const closeModal = () => setOpen(false);
  return (
    <Modal
      className="InsufficientFundsModal"
      isOpen={isOpen}
      onClose={closeModal}
      appElement={document.getElementById('app')}
    >
      <div className="InsufficientFundsModal_body">
        <span className="InsufficientFundsModal_header">
          There aren't enough funds in your account.
        </span>
        <p>
          You can pay a smaller amount, select a different bank account, or
          schedule a payment.
        </p>
        <img src={errorPowerCable} alt="error" />
        <Button className="InsufficientFundsModal_button" onClick={closeModal}>
          Close
        </Button>
      </div>
    </Modal>
  );
};

export default InsufficientFundsModal;
