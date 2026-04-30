import { ReactNode } from 'react';
import ReactModal from 'react-modal';
import cx from 'classnames';
import { Button } from '@missionlane/compass-ui';

interface ModalAlertProps {
  children: ReactNode;
  className?: string;
  contentLabel?: string;
  isOpen: boolean;
  onClose: () => void;
}

const ModalAlert = ({
  children,
  className,
  contentLabel = 'Mission Lane Alert',
  isOpen,
  onClose,
}: ModalAlertProps) => {
  return (
    <div>
      <ReactModal
        isOpen={isOpen}
        contentLabel={contentLabel}
        className={cx(
          'flex flex-column justify-center overflow-auto overflow-scrolling-touch h-100',
          className,
        )}
        overlayClassName="fixed--fill z-3"
        onRequestClose={onClose}
      >
        <div className="bg-white shadow-modal pa3 pv4-ns ph3-half-ns sans-serif lh-copy w-90 w28-ns center br2 relative outline-0">
          <div className="pb3">{children}</div>
          <div className="flex justify-end">
            <Button onPress={onClose} size="small" text="Close" />
          </div>
        </div>
      </ReactModal>
    </div>
  );
};

export default ModalAlert;
