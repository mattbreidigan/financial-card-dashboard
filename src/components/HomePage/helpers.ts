import { partOfDay } from '@missionlane/js-utils';
import { Title } from 'components/TitleBar/TitleBar';
import { GetCreditCards_creditCards } from './types/GetCreditCards';
import isNil from 'utils/isNil';

export function getCustomerGreeting(customerFirstName?: string): Title {
  if (customerFirstName) {
    return {
      primaryText: `Good ${partOfDay().toLowerCase()},`,
      secondaryText: customerFirstName,
    };
  }
  return {
    primaryText: `Good ${partOfDay().toLowerCase()}`,
  };
}

export const checkIfSomeCreditCardsAreHydrated = (
  creditCards: GetCreditCards_creditCards[],
) =>
  creditCards.some(
    (cc) => !isNil(cc.currentBalance) && !isNil(cc.availableCredit),
  );
