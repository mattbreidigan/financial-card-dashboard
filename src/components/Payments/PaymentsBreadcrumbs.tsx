import { AccountBreadcrumbs } from 'components/Account/AccountBreadcrumbs';
import { BreadcrumbsProps } from 'components/General/Breadcrumbs/Breadcrumbs';

export const PaymentsBreadcrumbs = ({
  items = [],
}: Partial<BreadcrumbsProps>) => {
  return (
    <AccountBreadcrumbs
      items={[{ text: 'Payments', link: '../payments' }, ...items]}
    />
  );
};
