import React from 'react';
import StatementsModalBody from './StatementsModalBody';
import Modal from '../General/Modal';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';

interface StatementsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const StatementsModal = ({ isOpen, onClose }: StatementsModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <BugsnagErrorBoundary
        FallbackComponent={() => <GenericFallbackFull className="h-75-ns" />}
      >
        <StatementsModalBody />
      </BugsnagErrorBoundary>
    </Modal>
  );
};

export default StatementsModal;
