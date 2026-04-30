import { H3, H5, P3 } from '@missionlane/compass-ui';
import { Modal } from '@missionlane/react-shared-ui-library';
import './PlaidFAQModal.css';

export interface PlaidFAQModalProps {
  isOpen: boolean;
  setShowModal: (showPlaidModal: boolean) => void;
}

const PlaidFAQModal = ({ isOpen, setShowModal }: PlaidFAQModalProps) => {
  return (
    <Modal
      className="plaid-faq-modal"
      isOpen={isOpen}
      onClose={() => setShowModal(false)}
      appElement={document.getElementById('app')}
    >
      <div className="plaid-faq-modal-content">
        <div className="mb4">
          <H3>Frequently Asked Questions</H3>
        </div>
        <div className="mb4">
          <H5>What is Plaid?</H5>
        </div>
        <P3>
          Plaid is a free and safe service that easily connects your bank to
          your Mission Lane account.
        </P3>
        <div className="mv4">
          <H5>Why should I link my account?</H5>
        </div>
        <P3>
          Linking your bank account with Plaid allows us to determine your
          ability to manage a higher credit limit based on your cash flow.
        </P3>
        <div className="mv4">
          <H5>How long does it take?</H5>
        </div>
        <P3>
          It only takes a couple of minutes to connect your bank account with
          Plaid.
        </P3>
        <div className="mv4">
          <H5>What will you do with my data?</H5>
        </div>
        <P3>
          We'll use your bank account data to determine whether you're eligible
          for a higher credit limit. We won't use it to lower your limit.
        </P3>
      </div>
    </Modal>
  );
};

export default PlaidFAQModal;
