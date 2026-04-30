import Modal from 'components/General/Modal';
import {
  ReplacementMailedContent,
  ReplacementDelayedContent,
  ReplacementReturnedContent,
} from './ReplacementCardModalContent';
import { gql } from '@apollo/client';
import { IssuanceState } from 'graphql/globalTypes';
import { ReplacementCardModalQuery } from './types/ReplacementCardModalQuery';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';

const query = gql`
  query ReplacementCardModalQuery($accountId: String!) {
    customer {
      id
      contactInfo {
        email
        address {
          street1
          street2
          city
          state
          postalCode
        }
      }
    }
    account(accountId: $accountId) {
      id
      statuses {
        isChargedOff
      }
      cardDetails {
        last4
        issuanceState
      }
    }
  }
`;

interface Content {
  onClose: () => void;
}

const Content = ({ onClose }: Content) => {
  const { data } = useAccountIdQuery<ReplacementCardModalQuery>(query);
  const { account } = data || {};

  switch (account?.cardDetails.issuanceState) {
    case IssuanceState.PRE_MAILED:
    case IssuanceState.MAILED:
      return <ReplacementMailedContent onActivateClicked={onClose} />;
    case IssuanceState.DELAYED:
      return (
        <ReplacementDelayedContent
          isChargedOff={account?.statuses?.isChargedOff}
          onActivateClicked={onClose}
        />
      );
    case IssuanceState.RETURNED:
      return (
        <ReplacementReturnedContent
          isChargedOff={account?.statuses?.isChargedOff}
        />
      );
    default:
      return null;
  }
};

interface ReplacementCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ReplacementCardModal = ({
  isOpen,
  onClose,
}: ReplacementCardModalProps) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <Content onClose={onClose} />
  </Modal>
);

export default ReplacementCardModal;
