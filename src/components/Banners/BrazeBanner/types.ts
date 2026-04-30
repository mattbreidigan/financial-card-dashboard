import { Card } from '@braze/web-sdk';

export interface BrazeContentCard extends Card {
  title?: string;
  description?: string;
}
