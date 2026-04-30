import { Modal as GenericModal } from '@missionlane/react-shared-ui-library';

/**
 * @deprecated This uses a react-shared-ui-library Modal internally, which is a deprecated
 * dependency. Going forward, if a new modal must be added, we should implement one in 
 * compass-ui first, rather than continuing to use this component.
 */
const Modal = (props) => (
  <GenericModal
    appElement={document.getElementById('app')}
    isOpen={props.isOpen}
    onClose={props.onClose}
    contentLabel={props.contentLabel}
    className={props.className}
  >
    {props.children}
  </GenericModal>
);

export default Modal;
