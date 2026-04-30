import { render, screen } from '@testing-library/react';
import PaymentKardBodyV2, {
  DEFAULT_LATE_TEXT,
  LATE_BUT_COVERED_TEXT,
  LATE_NOT_COVERED_TEXT,
} from '../PaymentKardBodyV2';
import { getUTC } from '@missionlane/js-utils';
import { useFlags } from 'launchdarkly-react-client-sdk';
import MockDate from 'mockdate';
import dayjs from 'dayjs';
import { PaymentKardQueryV2_account_upcomingPayments } from '../types/PaymentKardQueryV2';
import { usePastDueStatuses } from 'utils/hooks/usePastDueStatuses';
import { BucketStatus } from '../PaymentKardV2';

const mockUseFlags = useFlags as jest.Mock;
const mockUsePastDueStatuses = usePastDueStatuses as jest.Mock;

jest.mock('launchdarkly-react-client-sdk', () => ({
  useFlags: jest.fn(),
}));

jest.mock('utils/hooks/usePastDueStatuses', () => ({
  usePastDueStatuses: jest.fn(),
}));

describe('<PaymentKardBodyV2 />', () => {
  it('Should render PaymentKardBodyV2 with formatted due date', async () => {
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: false,
      },
    }));

    const { container } = render(
      <PaymentKardBodyV2
        minimumDue={100}
        printDueDate="2023-01-03"
        upcomingPayments={undefined}
        onUpcomingPaymentsLinkClick={jest.fn()}
        cycleDate="2021-01-06"
        pastDueStatus=""
        pastDueBalance={0}
      />,
    );
    expect(screen.getByText('Due Jan 3')).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render current but late notifications w/ no scheduled payments', async () => {
    MockDate.set(new Date('1/11/2023'));
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: false,
        isLate: true,
      },
    }));

    const printDueDate = dayjs().add(-1, 'days').format('YYYY-MM-DD');
    const cycleDate = dayjs().add(3, 'days').format('YYYY-MM-DD');
    const formatDueDate = getUTC(printDueDate).format('MMM D');

    const { container } = render(
      <PaymentKardBodyV2
        minimumDue={100}
        printDueDate={printDueDate}
        upcomingPayments={undefined}
        onUpcomingPaymentsLinkClick={jest.fn()}
        cycleDate={cycleDate}
        pastDueStatus=""
        pastDueBalance={0}
      />,
    );
    expect(screen.getByText(`Due ${formatDueDate}`)).toBeDefined();
    expect(screen.getByText(DEFAULT_LATE_TEXT)).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render current but late notifications w/ scheduled payments covering amount', async () => {
    MockDate.set(new Date('1/11/2023'));

    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: false,
        isLate: true,
      },
    }));

    const minDue = 100;
    const dueDate = dayjs().add(-1, 'days');
    const printDueDate = dueDate.format('YYYY-MM-DD');
    const cycleDate = dueDate.add(3, 'days').format('YYYY-MM-DD');
    const formatDueDate = getUTC(printDueDate).format('MMM D');
    const coveredPaymentDate = dueDate.add(1, 'days').format('YYYY-MM-DD');
    const coveredPaymentDateFormatted = dueDate.add(1, 'days').format('MMM D');

    const upcomingPayments: PaymentKardQueryV2_account_upcomingPayments[] = [
      {
        __typename: 'Payment',
        id: '123',
        amount: minDue,
        date: coveredPaymentDate,
      },
      {
        __typename: 'Payment',
        id: '456',
        amount: 200,
        date: dueDate.add(2, 'days').format('YYYY-MM-DD'),
      },
    ];

    const { container } = render(
      <PaymentKardBodyV2
        minimumDue={minDue}
        printDueDate={printDueDate}
        upcomingPayments={upcomingPayments}
        onUpcomingPaymentsLinkClick={jest.fn()}
        cycleDate={cycleDate}
        pastDueStatus=""
        pastDueBalance={0}
      />,
    );
    expect(screen.getByText(`Due ${formatDueDate}`)).toBeDefined();
    expect(
      screen.getByText(LATE_BUT_COVERED_TEXT(coveredPaymentDateFormatted)),
    ).toBeDefined();
    expect(
      screen.getByText(`${upcomingPayments.length} payments scheduled`),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render current but late notifications w/ scheduled payments covering on cycle date', async () => {
    MockDate.set(new Date('1/11/2023'));
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: false,
        isLate: true,
      },
    }));

    const minDue = 600;
    const dueDate = dayjs().add(-1, 'days');
    const printDueDate = dueDate.format('YYYY-MM-DD');
    const cycleDate = dueDate.add(3, 'days').format('YYYY-MM-DD');
    const formatDueDate = getUTC(printDueDate).format('MMM D');
    const coveredPaymentDate = dueDate.add(3, 'days').format('YYYY-MM-DD');
    const coveredPaymentDateFormatted = dueDate.add(3, 'days').format('MMM D');

    const upcomingPayments: PaymentKardQueryV2_account_upcomingPayments[] = [
      {
        __typename: 'Payment',
        id: '123',
        amount: 100,
        date: dueDate.add(1, 'days').format('YYYY-MM-DD'),
      },
      {
        __typename: 'Payment',
        id: '456',
        amount: 200,
        date: dueDate.add(2, 'days').format('YYYY-MM-DD'),
      },
      {
        __typename: 'Payment',
        id: '789',
        amount: 600,
        date: coveredPaymentDate,
      },
    ];

    const { container } = render(
      <PaymentKardBodyV2
        minimumDue={minDue}
        printDueDate={printDueDate}
        upcomingPayments={upcomingPayments}
        onUpcomingPaymentsLinkClick={jest.fn()}
        cycleDate={cycleDate}
        pastDueStatus=""
        pastDueBalance={0}
      />,
    );
    expect(screen.getByText(`Due ${formatDueDate}`)).toBeDefined();
    expect(
      screen.getByText(LATE_BUT_COVERED_TEXT(coveredPaymentDateFormatted)),
    ).toBeDefined();
    expect(
      screen.getByText(`${upcomingPayments.length} payments scheduled`),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render current but late notifications w/ scheduled payments not covering min due', async () => {
    MockDate.set(new Date('1/11/2023'));
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: false,
        isLate: true,
      },
    }));

    const minDue = 600;
    const dueDate = dayjs().add(-1, 'days');
    const printDueDate = dueDate.format('YYYY-MM-DD');
    const formatDueDate = getUTC(printDueDate).format('MMM D');
    const cylceDate = dueDate.add(3, 'days').format('YYYY-MM-DD');
    const formattedCycleDate = dueDate.add(3, 'days').format('MMM D');

    const upcomingPayments: PaymentKardQueryV2_account_upcomingPayments[] = [
      {
        __typename: 'Payment',
        id: '123',
        amount: 100,
        date: dueDate.add(1, 'days').format('YYYY-MM-DD'),
      },
      {
        __typename: 'Payment',
        id: '456',
        amount: 200,
        date: dueDate.add(2, 'days').format('YYYY-MM-DD'),
      },
    ];
    const { container } = render(
      <PaymentKardBodyV2
        minimumDue={minDue}
        printDueDate={printDueDate}
        upcomingPayments={upcomingPayments}
        onUpcomingPaymentsLinkClick={jest.fn()}
        cycleDate={cylceDate}
        pastDueStatus=""
        pastDueBalance={0}
      />,
    );

    expect(screen.getByText(`Due ${formatDueDate}`)).toBeDefined();
    expect(
      screen.getByText(LATE_NOT_COVERED_TEXT(formattedCycleDate)),
    ).toBeDefined();
    expect(
      screen.getByText(`${upcomingPayments.length} payments scheduled`),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardBodyV2 with Bucket 1 warning message', async () => {
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: true,
      },
    }));

    const { container } = render(
      <PaymentKardBodyV2
        pastDueStatus={BucketStatus.BUCKET_1}
        minimumDue={3000}
        pastDueBalance={2000}
        printDueDate={'2023-01-03'}
        cycleDate={undefined}
        upcomingPayments={undefined}
        onUpcomingPaymentsLinkClick={() => {}}
      />,
    );
    expect(
      screen.getByText(
        'Pay your past due balance to be able to use your card again. If you’re able to pay before 01/03, we won’t report your account as past due to the credit bureaus.',
      ),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardBodyV2 with Bucket 2 to 5 warning message', async () => {
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: true,
      },
    }));

    const { container } = render(
      <PaymentKardBodyV2
        pastDueStatus={BucketStatus.BUCKET_2_TO_5}
        minimumDue={3000}
        pastDueBalance={2000}
        printDueDate={'2023-01-03'}
        cycleDate={undefined}
        upcomingPayments={undefined}
        onUpcomingPaymentsLinkClick={() => {}}
      />,
    );
    expect(
      screen.getByText(
        'Pay your past due balance now to be able to use your card again.',
      ),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  it('Should render PaymentKardBodyV2 with Bucket 6 warning message', async () => {
    mockUseFlags.mockImplementation(() => ({
      showPastDueExperience: true,
    }));

    mockUsePastDueStatuses.mockImplementation(() => ({
      status: {
        isPastDue: true,
      },
    }));

    const { container } = render(
      <PaymentKardBodyV2
        pastDueStatus={BucketStatus.BUCKET_6}
        minimumDue={3000}
        pastDueBalance={2000}
        printDueDate={'2023-01-03'}
        cycleDate={undefined}
        upcomingPayments={undefined}
        onUpcomingPaymentsLinkClick={() => {}}
      />,
    );
    expect(
      screen.getByText(
        'To prevent charging off, pay your past due balance now.',
      ),
    ).toBeDefined();
    expect(container).toMatchSnapshot();
  });
});
