export default (pendingPayments, nextStatementCloseDate) => {
  if (!pendingPayments || pendingPayments.length === 0) {
    return 0;
  }

  return pendingPayments
    .filter(({ date }) => date < nextStatementCloseDate)
    .reduce((sum, payment) => sum + payment.amount * -1, 0);
};
