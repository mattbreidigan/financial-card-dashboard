import { Banner } from '../MaintenanceBanner/MaintenanceBanner';
import { BrazeContentCard } from './types';

import {
  getCachedContentCards,
  requestContentCardsRefresh,
} from '@braze/web-sdk';

/**
 * Refreshes Braze content cards cache and then returns the cached cards
 */
const getBrazeContentCards = (): BrazeContentCard[] => {
  requestContentCardsRefresh();
  const cachedContent = getCachedContentCards();

  return cachedContent?.cards || [];
};

/**
 * When a content card campaign is configured in braze to create a maintanence banner it will need the following extras.
 *  required contentType = maintenance (content cards of other contentTypes or without a content type will not be parsed)
 *  required level - warning, error (future type of information is a TODO.)
 *  url - this is the URL you'd like to add after the message in the banner if a url is added than urlText is required.
 *  urlText - this is the text that will be displayed for the link in the banner.
 *
 * @returns a list of the props that will make up a maintanence banner powerd by braze.
 */
export const getBrazeMaintanenceBanners = (): Banner[] => {
  const contentCards = getBrazeContentCards();

  const banners = contentCards.reduce(
    (cards: Banner[], card: BrazeContentCard) => {
      if (card.extras?.contentType === 'maintenance' && !!card.description) {
        cards.push({
          level: card.extras?.level || 'warning',
          text: card.description,
          url: card.extras?.url,
          urlText: card.extras?.urlText,
        });
      }
      return cards;
    },
    [],
  );

  return banners;
};
