import React from 'react';
import { IssuanceState } from 'graphql/globalTypes';
import DefaultDashboard from './Dashboard/DefaultDashboard';
import DefaultDashboardV2 from './Dashboard/DefaultDashboardV2';
import {
  PreCardMailedDashboard,
  CardMailedDashboard,
  CardDelayedDashboard,
  DeliveryFailedDashboard,
} from './Dashboard/OnboardingDashboards';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { Title } from 'components/TitleBar/TitleBar';
import { getCustomerGreeting } from 'components/HomePage/helpers';

export const getNewCardDashboardComponent = (
  issuanceState: IssuanceState | undefined,
  compassDefaultDashboard: boolean,
): React.FC => {
  switch (issuanceState) {
    case IssuanceState.PRE_MAILED:
      return PreCardMailedDashboard;
    case IssuanceState.MAILED:
      return CardMailedDashboard;
    case IssuanceState.DELAYED:
      return CardDelayedDashboard;
    case IssuanceState.RETURNED:
      return DeliveryFailedDashboard;
    case IssuanceState.ACTIVATED:
    case IssuanceState.CANCELED:
      return compassDefaultDashboard ? DefaultDashboardV2 : DefaultDashboard;
    default:
      return GenericFallbackFull;
  }
};

export const getReplacementCardDashboardComponent = (
  issuanceState: IssuanceState | undefined,
  compassDefaultDashboard: boolean,
): React.FC => {
  if (issuanceState) {
    return compassDefaultDashboard ? DefaultDashboardV2 : DefaultDashboard;
  }

  return GenericFallbackFull;
};

export const getAccountSummaryPageTitle = (
  displayDoneMessage: boolean,
  displayCustomerGreeting: boolean,
  customerFirstName: string | undefined,
  defaultPageTitle: Title,
): Title | undefined => {
  if (displayDoneMessage) {
    return {
      primaryText: 'Congratulations!',
      secondaryText: "You're done.",
    };
  }
  if (displayCustomerGreeting) {
    return getCustomerGreeting(customerFirstName);
  }
  return defaultPageTitle;
};
