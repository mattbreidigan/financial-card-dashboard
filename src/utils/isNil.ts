/**
 * Checks if a value is null or undefined
 */
const isNil = <T>(value: T | null | undefined): value is null | undefined =>
  value == null;

export default isNil;
