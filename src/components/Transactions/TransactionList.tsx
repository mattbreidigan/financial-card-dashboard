import cx from 'classnames';
import TransactionItem from './TransactionItem';
import { ActivitiesFields } from './types/ActivitiesFields';
interface Props {
  transactions?: ActivitiesFields[];
  numberToShow?: number;
  showDividers?: boolean;
  noTransactionsMessage: string;
  noTransactionsMessageClasses?: string;
}

const TransactionList = ({
  transactions = [],
  numberToShow,
  showDividers,
  noTransactionsMessage,
  noTransactionsMessageClasses,
}: Props) => (
  <div className={cx(showDividers && 'pt3 bt b--ink-20 bw1')}>
    {!transactions.length ? (
      <p className={cx('ink mt0 mb4', noTransactionsMessageClasses)}>
        {noTransactionsMessage}
      </p>
    ) : (
      transactions
        .slice(0, numberToShow)
        .map((transaction) => (
          <TransactionItem
            showDividers={showDividers}
            key={transaction.id}
            transaction={transaction}
          />
        ))
    )}
  </div>
);

export default TransactionList;
