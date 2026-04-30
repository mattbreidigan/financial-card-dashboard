import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import ScheduledPayments from '../../ScheduledPayments/index';
import { PaymentType, ActivityType, ActivityState } from 'graphql/globalTypes';
import { render } from '@testing-library/react';

describe('<ScheduledPayments />', () => {
  it('should not appear with no payments', () => {
    const { container } = render(
      <MemoryRouter>
        <ScheduledPayments upcomingPayments={[]} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it('displays correctly', () => {
    const upcomingPayments = [
      {
        id: '123',
        amount: -98488,
        description: 'Payment from account 3342',
        fundingAccount: {
          id: 123,
          numberLast4: '3342',
          bankName: 'Bank of America',
        },
        state: ActivityState.SCHEDULED,
        type: ActivityType.PAYMENT,
        reference: '',
        date: 1508793251000,
      },
      {
        id: '124',
        amount: -98488,
        description: 'Payment from account 3342',
        fundingAccount: {
          id: 124,
          numberLast4: '3342',
          bankName: 'Bank of America',
        },
        type: ActivityType.PAYMENT,
        state: ActivityState.PENDING,
        reference: '',
        date: 1508793251000,
      },
    ];

    const autopay = {
      id: '125',
      amount: 2500,
      paymentType: PaymentType.MONTHLY_FIXED,
      nextPaymentDate: '2021-09-25',
      dayOfMonth: 25,
      fundingAccount: {
        id: 124,
        numberLast4: '3342',
        bankName: 'Bank of America',
      },
    };

    const { container } = render(
      <MemoryRouter>
        <ScheduledPayments
          upcomingPayments={upcomingPayments}
          autopay={autopay}
        />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });
});
