import { Button, Modal } from '@missionlane/react-shared-ui-library';
import plaidStart from 'assets/plaidStart.svg';
import './PlaidModal.css';
import LoadingSpinner from 'components/General/LoadingSpinner';

export interface PlaidModalProps {
  isOpen: boolean;
  loading: boolean;
  setShowPlaidModal: (showPlaidModal: boolean) => void;
  launchPlaid: () => void;
}

const PlaidModal = ({
  isOpen,
  loading,
  setShowPlaidModal,
  launchPlaid,
}: PlaidModalProps) => {
  function closeModal() {
    setShowPlaidModal(false);
  }

  return (
    <Modal
      className="plaid-modal"
      isOpen={isOpen}
      onClose={closeModal}
      appElement={document.getElementById('app')}
    >
      <div className="modal__content" data-testid={'modal-client-id'}>
        {!loading ? (
          <>
            <p className="mb3 modal__title">
              Easily link your bank with Plaid.
            </p>
            <div className="flex justify-center mb3">
              <img className="w-70 w-100-ns" src={plaidStart} alt="" />
            </div>
            <p className="mt0 mb3">
              We use Plaid to securely connect your bank account to your Mission
              Lane account.
            </p>
            <p className="mt0 mb3">
              By linking your bank account through Plaid, you allow us to
              receive information from Plaid and send you other offerings to
              support your financial journey.
            </p>
            <Button className="w-100 w-auto-l fr" onClick={launchPlaid}>
              Take me to Plaid
            </Button>
          </>
        ) : (
          <LoadingSpinner />
        )}
      </div>
    </Modal>
  );
};

export default PlaidModal;
