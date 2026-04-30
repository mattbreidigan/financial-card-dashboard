const removeNil = <T>(value: T | null | undefined): T | undefined =>
  value == null ? undefined : value;

export default removeNil;
