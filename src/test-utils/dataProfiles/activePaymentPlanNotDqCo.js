import chargedOff from './chargedOff';

const card = Object.assign({}, chargedOff, {
  hasActivePaymentPlan: true,
  chargeOffCode: '0',
  delinquencyStatus: null,
  treatments: {}
});

export default card;
