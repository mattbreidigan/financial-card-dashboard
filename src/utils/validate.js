import { isNumeric } from '@missionlane/js-utils';

/**
 * @deprecated
 */
const lengthLessThanOrEqualTo = (val, len) => val.length <= len;

/**
 * @deprecated
 */
const numeric = (val) => isNumeric(val);

/**
 * @deprecated
 */
const required = (val) => !!val;

/**
 * @deprecated
 */
const zipCode = (val) => /^\d{5}(-\d{4})?$/.test(val);

export default {
  lengthLessThanOrEqualTo,
  numeric,
  required,
  zipCode,
};
