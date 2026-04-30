import { IconNames } from '@missionlane/compass-ui/lib/typescript/components/Icon/Icon';
import { ReactElement } from 'react';

export interface PaymentMethod {
  name: string;
  url: string;
  icon: ReactElement;
  iconName: IconNames;
  blurb: string;
  title: string;
}
