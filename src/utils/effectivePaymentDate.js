import { getET } from '@missionlane/react-shared-ui-library';

const effectivePaymentDate = (timestamp) => {
  const d = getET(timestamp);
  return d.get('hour') < 17 ? d : d.add(1, 'day');
};

export default effectivePaymentDate;
