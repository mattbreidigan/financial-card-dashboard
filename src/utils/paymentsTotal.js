const paymentsTotal = (payments) =>
  payments.reduce((acc, p) => acc + p.amount * -1, 0);

export default paymentsTotal;
