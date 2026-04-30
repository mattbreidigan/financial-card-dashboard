import sizeMe, { SizeMeProps } from 'react-sizeme';
import PaymentsOverviewItem from './PaymentsOverviewItem';
import { ScheduledPayment } from 'utils/convertAutopayToScheduledPayment';

const NoActivity = () => (
  <li className="list flex-ns justify-between-ns pv3 bb-ink-60 cf:after">
    <div>No activity yet.</div>
  </li>
);
interface Props {
  payments: ScheduledPayment[];
  size: SizeMeProps['size'];
}

const PaymentsOverviewItems = ({ payments, size }: Props) => (
  <ul className="bg-white pa0 ph2 mv3 bt bb b--ink-20">
    {payments.length ? (
      payments.map((payment, i) => (
        <PaymentsOverviewItem
          key={payment.id}
          payment={payment}
          size={size}
          last={i + 1 === payments.length}
        />
      ))
    ) : (
      <NoActivity />
    )}
  </ul>
);

export default sizeMe()(PaymentsOverviewItems);
