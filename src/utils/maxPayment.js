import paymentsTotal from './paymentsTotal';

const maxPayment = (currentBalance, payments) =>
  currentBalance - paymentsTotal(payments);

export default maxPayment;
