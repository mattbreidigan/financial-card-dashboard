import PropTypes from 'prop-types';
import { CheckIcon, Button } from '@missionlane/react-shared-ui-library';

const ActivationSuccess = ({ onOk }) => (
  <div className="mt4 pb6 mw8 center">
    <h2 className="f4-half mt0 mb4">
      <CheckIcon className="pr2 green" />
      Your card is activated!
    </h2>
    <div className="fw1">
      Great! Your credit card is active and ready to use.
    </div>
    <Button className="center w-100 w-auto-ns db mt4" onClick={onOk}>
      Return to home
    </Button>
  </div>
);

ActivationSuccess.defaultProps = {
  onOk: () => {},
};

ActivationSuccess.propTypes = {
  onOk: PropTypes.func,
};

export default ActivationSuccess;
