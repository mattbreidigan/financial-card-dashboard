import { render } from '@testing-library/react';
import { ActivityState, ActivityType } from 'graphql/globalTypes';
import { ScheduledPaymentsV2 } from '../ScheduledPayments';
import { UpcomingPaymentsQuery_account_upcomingPayments } from 'components/MakePayment/types/UpcomingPaymentsQuery';

describe('<ScheduledPaymentsV2 />', () => {
  it('matches snapshot for empty upcoming payments', () => {
    const props = { upcomingPayments: [] };
    const { container } = render(<ScheduledPaymentsV2 {...props} />);
    expect(container).toMatchSnapshot();
  });
  it('matches snapshot for undefined payments', () => {
    const props = { upcomingPayments: undefined };
    const { container } = render(<ScheduledPaymentsV2 {...props} />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with payments', () => {
    const props = {
      upcomingPayments: [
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
          date: '1508793251000',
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
          date: '1508793251000',
        },
      ] as UpcomingPaymentsQuery_account_upcomingPayments[],
    };

    const { container } = render(<ScheduledPaymentsV2 {...props} />);
    expect(container).toMatchSnapshot();
  });
});
