import { RightArrowIcon } from '@missionlane/react-shared-ui-library';
import GenericBanner from './GenericBanner';

const PrivacyPolicyUpdateBanner = () => (
  <GenericBanner>
    Please review updates to our{' '}
    <a
      href={`${process.env.REACT_APP_MONO_URL}/generic-card-privacy`}
      className="inline-flex"
    >
      Consumer Privacy Notice{' '}
      <RightArrowIcon small className="v-mid pl1 upswing-green" />
    </a>
  </GenericBanner>
);

export default PrivacyPolicyUpdateBanner;
