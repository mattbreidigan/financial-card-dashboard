import chargedOff from './chargedOff';

const card = Object.assign({}, chargedOff, {
    katabatSSOUrl: 'https://katabat.com/',
    isPaymentPlanEligible: true
});
  
export default card;
