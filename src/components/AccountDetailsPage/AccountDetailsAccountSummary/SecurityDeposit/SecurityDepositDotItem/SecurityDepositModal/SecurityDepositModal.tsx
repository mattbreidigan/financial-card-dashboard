import { H3 } from '@missionlane/compass-ui';
import { TrackService } from 'services';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

import Modal from '../../../../../General/Modal';

interface SecurityDepositModalProps {
  isModalOpen: boolean;
  setModalClosed(): any;
}

const SecurityDepositModal = (props: SecurityDepositModalProps) => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const { isModalOpen, setModalClosed } = props;

  if (isModalOpen) {
    TrackService.modal('View Deposit Explanation', customerAndAccountIds);
  }

  return (
    <>
      <Modal isOpen={isModalOpen} onClose={setModalClosed}>
        <div className="pa3 bg-white">
          <H3>Security Deposit</H3>
          <p>
            Your security deposit is held as a collateral for your secured card
            credit line. As you build your credit and get into good standing.
            Mission Lane will return your deposit upon graduation. You may also
            close your account to retrieve your deposit.
          </p>
        </div>
      </Modal>
    </>
  );
};

export default SecurityDepositModal;
