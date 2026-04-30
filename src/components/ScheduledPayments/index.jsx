import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import cx from 'classnames';
import { ReloadIcon, Icon } from '@missionlane/react-shared-ui-library';
import { formatCents, effectivePaymentDate } from '@missionlane/js-utils';
import canCancelPayment from 'utils/treatments/canCancelPayment';
import convertAutopayToScheduledPayment from 'utils/convertAutopayToScheduledPayment';
import { sortArrayByDate } from 'utils/sortArrayByDate';
import { ActivityState, PaymentType } from 'graphql/globalTypes';
import { AUTOPAY_TYPES } from 'components/PaymentsOverview/PaymentsOverviewItem';

const getPaymentAmount = (payment) => {
  if (payment.type === PaymentType.MONTHLY_MINIMUM) {
    return 'Minimum payment';
  }
  if (payment.type === PaymentType.MONTHLY_STATEMENT_BALANCE) {
    return 'Statement balance';
  }

  return formatCents(payment.amount * -1);
};

class ScheduledPayments extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isShowing: !props.collapseOnMobile,
    };

    this.toggle = this.toggle.bind(this);
  }

  toggle() {
    this.setState((prevState) => ({
      isShowing: !prevState.isShowing,
    }));
  }

  render() {
    const {
      upcomingPayments,
      autopay,
      collapseOnMobile,
      onCancelClick,
      onManageAutopayClick,
      fromDashboard = false,
    } = this.props;

    const payments = [...(upcomingPayments || [])];
    if (autopay) {
      const formattedAutopay = convertAutopayToScheduledPayment(autopay);
      payments.push(formattedAutopay);
    }

    if (!payments || !payments.length) {
      return null;
    }

    const sortedPayments = sortArrayByDate(payments, 'asc');

    return (
      <div>
        <div className={cx('fw7 ink db-ns mb3', { dn: collapseOnMobile })}>
          Scheduled Payments
        </div>
        <div
          className={cx('f6 blue hover-indigo dn-ns pointer mb3', {
            dn: !collapseOnMobile,
          })}
          onClick={this.toggle}
        >
          {this.state.isShowing && (
            <span>
              <Icon
                className="fas fa-caret-up mr2"
                role="img"
                aria-label="hide"
              />
              Hide{' '}
            </span>
          )}
          {!this.state.isShowing && (
            <span>
              <Icon
                className="fas fa-caret-down mr2"
                role="img"
                aria-label="hide"
              />
              {"Show "}
            </span>
          )}
          scheduled payments ({sortedPayments.length})
        </div>
        <div
          className={cx(
            'mb3',
            { 'db-ns': collapseOnMobile },
            { db: this.state.isShowing },
            { dn: !this.state.isShowing },
          )}
        >
          {sortedPayments.map((payment, i) => (
            <blockquote
              className={cx('b--ink-10 ma0 pv3 bb bw1', { bt: i === 0 })}
              key={payment.id}
            >
              <div className="flex justify-between mb1">
                <div className="ink fw7">
                  {getPaymentAmount(payment)}
                  {AUTOPAY_TYPES.includes(payment.type) && (
                    <ReloadIcon
                      role="img"
                      aria-label="recurring"
                      className="ml1 green"
                    />
                  )}
                </div>
                <div className="ink fw7">
                  {effectivePaymentDate(payment.date).format(
                    'ddd, MMM D, YYYY',
                  )}
                </div>
              </div>

              <div className="light-ink">
                {payment.fundingAccount
                  ? `${payment.fundingAccount.bankName} (••••${payment.fundingAccount.numberLast4})`
                  : '(Debit payment)'}
                <br />
                {payment.state === ActivityState.PENDING && (
                  <div className="light-ink i">Pending</div>
                )}
                {AUTOPAY_TYPES.includes(payment.type) && (
                  <Link
                    to={
                      fromDashboard
                        ? 'payments/manage-auto-pay'
                        : '../manage-auto-pay'
                    }
                    onClick={onManageAutopayClick}
                    className="blue hover-indigo link"
                  >
                    Manage Auto Pay
                  </Link>
                )}
                {canCancelPayment(payment) && (
                  <Link
                    to={`${
                      fromDashboard ? 'payments' : '..'
                    }/cancel-payment/${payment.id.replace('autopay-', '')}`}
                    onClick={onCancelClick}
                    className="blue hover-indigo link"
                  >
                    Cancel
                  </Link>
                )}
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    );
  }
}

ScheduledPayments.defaultProps = {
  payments: null,
  collapseOnMobile: true,
  onCancelClick: () => {},
};

ScheduledPayments.propTypes = {
  onCancelClick: PropTypes.func,
  upcomingPayments: PropTypes.array.isRequired,
  autopay: PropTypes.object,
};

export default ScheduledPayments;
