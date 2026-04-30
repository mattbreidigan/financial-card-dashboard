import chargedOff from './chargedOff';

const card = Object.assign({}, chargedOff, {
  delinquencyStatus: 'DQ_5',
  treatments: {}
});

export default card;
