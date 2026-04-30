import cx from 'classnames';
import { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

const PaymentSectionHeading = ({ children, className }: Props) => (
  <div className={cx('b mb1 mt3', className)}>{children}</div>
);

export default PaymentSectionHeading;
