import { getBrazeMaintanenceBanners } from './utils';
import { getCachedContentCards } from '@braze/web-sdk';

const mockGetCachedContentCards = getCachedContentCards as jest.Mock;

jest.mock('@braze/web-sdk', () => ({
  getCachedContentCards: jest.fn(),
  initialize: () => jest.fn(),
  requestContentCardsRefresh: () => jest.fn(),
}));

describe('getBrazeMaintanenceBanners', () => {
  test('getBrazeMaintanenceBanners correctly maps Braze Cards to Banner object', () => {
    mockGetCachedContentCards.mockReturnValue(mockBrazeCards);
    const banners = getBrazeMaintanenceBanners();
    expect(banners).toBeDefined();
    expect(banners.length).toEqual(1);
    expect(banners[0].level).toEqual('error');
    expect(banners[0].text).toEqual(
      '[Font awesome icon 16px solid] Message text is Suisse International 16px bold. Text recommended to be only 1 line and center aligned on desktop. Link regular 16px.',
    );
  });

  test('getBrazeMaintanenceBanners returns an empty array if there are no Braze cards', () => {
    mockGetCachedContentCards.mockReturnValue(mockEmptyBrazeCards);
    const banners = getBrazeMaintanenceBanners();
    expect(banners.length).toEqual(0);
  });
});

const mockBrazeCards = {
  cards: [
    {
      id: 'NjJlMTllYmVhMjhlZTgwMDc1NTgxYmUzXyRfY2M9YTI0NmU0NWItYWY3My1iOWQyLWI0OTUtN2U5MWJlYjRiNGE3Jm12PTYyZTE5ZWJlYTI4ZWU4MDA3NTU4MWJlNSZwaT1jbXA=',
      viewed: true,
      title: 'Maintance Banner Content Card',
      imageUrl: null,
      description:
        '[Font awesome icon 16px solid] Message text is Suisse International 16px bold. Text recommended to be only 1 line and center aligned on desktop. Link regular 16px.',
      created: '2022-07-28T18:15:55.000Z',
      updated: '2022-07-28T18:15:55.000Z',
      categories: [],
      expiresAt: '2022-08-04T18:15:55.000Z',
      url: null,
      linkText: '',
      aspectRatio: 1,
      extras: {
        url: 'https://www.google.com',
        level: 'error',
        urlText: 'Google ME',
        contentType: 'maintenance',
      },
      pinned: false,
      dismissible: true,
      dismissed: false,
      clicked: false,
      test: false,
      lt: null,
      rt: null,
      Y: 'ab-classic-card',
      Z: true,
    },
  ],
};

const mockEmptyBrazeCards = {
  cards: [],
};
