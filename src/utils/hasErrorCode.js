const hasErrorCode = (errors, code) =>
  errors.some((err) => err.message.includes(code));

export default hasErrorCode;
