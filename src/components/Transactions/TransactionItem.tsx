import cx from 'classnames';
import {
  formatCents,
  titleCase,
  getUTC,
  effectivePaymentDate,
} from '@missionlane/js-utils';

import { BugsnagErrorBoundary } from '../General/Bugsnag';
import { gql } from '@apollo/client';
import { ActivitiesFields } from './types/ActivitiesFields';

export const ACTIVITIES_FIELDS = gql`
  fragment ActivitiesFields on Activity {
    id
    state
    type
    description
    amount
    date
  }
`;

const getTime = (transaction: ActivitiesFields) =>
  transaction.state === 'PENDING'
    ? effectivePaymentDate(transaction.date)
    : getUTC(transaction.date);

const FallbackUI = () => (
  <li className="list cf:after ink">
    <p className="pv1 pr3 lh-copy">
      We&rsquo;re having trouble showing you this info. Please try again in a
      bit.
    </p>
  </li>
);

interface Props {
  transaction: ActivitiesFields;
  showDividers?: boolean;
}

const TransactionItem = ({ transaction, showDividers }: Props) => {
  const { state, type, description } = transaction;
  const isPosted = state === 'POSTED';
  const isPending = state === 'PENDING';
  const isPayment = type === 'PAYMENT';

  return (
    <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
      <li className={cx('list flex mb3', showDividers && 'bb b--ink-40 pb3')}>
        <div className="pt1 pb1 w-100 flex flex-row justify-between">
          {/* Why minWidth: 0? See https://css-tricks.com/flexbox-truncated-text/ */}
          <div className="flex flex-column" style={{ minWidth: 0 }}>
            <p
              className={cx(
                'mv0 pb1 pr2 truncate',
                isPosted && {
                  b: true,
                  green: isPayment,
                  ink: !isPayment,
                },
              )}
            >
              {titleCase(description)}
            </p>
            <p className="f8 mv0">
              {isPending
                ? 'Pending'
                : getTime(transaction).format('MMM D, YYYY')}
            </p>
          </div>
          <p
            className={cx(
              'f8 mv0',
              isPosted && {
                ink: !isPayment,
                green: isPayment,
              },
            )}
          >
            {formatCents(transaction.amount)}
          </p>
        </div>
      </li>
    </BugsnagErrorBoundary>
  );
};

export default TransactionItem;
