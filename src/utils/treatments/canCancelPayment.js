import { getET } from '@missionlane/js-utils';
import { ActivityState, PaymentType } from 'graphql/globalTypes';

const canCancelPayment = ({ state, type, date }) =>
  state === ActivityState.SCHEDULED &&
  !(type in PaymentType) &&
  getET(date).isAfter(getET(), 'day');

export default canCancelPayment;
