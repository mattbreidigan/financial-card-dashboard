import { FallbackKard } from '@missionlane/react-shared-ui-library';

import { CONTACT_US_LINK } from 'utils/constants';

import imgSrcPath from 'assets/ErrorCard.png';

/**
 * @deprecated This uses FallbackKard from react-shared-ui-library internally, which is a 
 * deprecated dependency. In any new work, a new Kard component should be created in compass-ui, 
 * and used as a wrapper for a re-implementation of this component.
 *  */
const GenericFallbackKard = () => (
  <FallbackKard imgSrcPath={imgSrcPath} contactUsHref={CONTACT_US_LINK} />
);

export default GenericFallbackKard;
