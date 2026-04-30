import { ActivityState, ActivityType, PaymentType } from 'graphql/globalTypes';
import PaymentDate from '../PaymentDate';
import { PaymentDateId } from '../types';
import { screen, cleanup, render } from '@testing-library/react';
import { MakePaymentQuery_account_paymentInfo } from '../gql/types/MakePaymentQuery';
import userEvent from '@testing-library/user-event';
import dayjs from 'dayjs';
import { UpcomingPaymentsQuery_account_upcomingPayments } from '../gql/types/UpcomingPaymentsQuery';
import PaymentDateV2 from '../PaymentDateV2';

const MOCK_DATE = '2021-09-14';
const MOCK_STATEMENT_DATE = '2021-09-25';

const onChangeStub = jest.fn();
const testProps = {
  showWarning: false,
  customPaymentDate: null,
  immediatePaymentDate: MOCK_DATE,
  selected: null,
  amountType: null,
  paymentInfo: {
    printDueDate: MOCK_DATE,
    minimumDue: 2500,
    nextStatementCloseDate: MOCK_STATEMENT_DATE,
  } as MakePaymentQuery_account_paymentInfo,

  onChange: onChangeStub,
  onCustomDateChange: () => {},
  upcomingPayments: [],
};

const getEtMock = () => {
  return dayjs(new Date(MOCK_DATE));
};

jest.mock('@missionlane/js-utils', () => {
  const original = jest.requireActual('@missionlane/js-utils');
  return {
    ...original,
    getET: getEtMock,
  };
});

describe('<PaymentDateV2 />', () => {
  afterEach(() => {
    cleanup();
    onChangeStub.mockClear();
  });

  it('renders correctly', () => {
    const { asFragment } = render(<PaymentDateV2 {...testProps} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders correctly with immediate date selected', () => {
    const props = {
      ...testProps,
      ...{
        selected: PaymentDateId.immediately,
      },
    };
    const { asFragment } = render(<PaymentDateV2 {...props} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders correctly with scheduled date selected', () => {
    const props = {
      ...testProps,
      ...{
        customPaymentDate: '2021-09-18',
        selected: PaymentDateId.scheduledDate,
      },
    };
    const { asFragment } = render(<PaymentDateV2 {...props} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders correctly with earliest date selected', () => {
    const props = {
      ...testProps,
      ...{
        selected: PaymentDateId.earliest,
        showPaymentsOutage: true,
      },
    };
    const { asFragment } = render(<PaymentDateV2 {...props} />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('handleSelctionChanged when selecting "Immediately"', () => {
    render(<PaymentDateV2 {...testProps} />);

    // handleSelctionChanged not called b/c prop selected = null
    expect(onChangeStub).not.toHaveBeenCalled();

    // handleSelctionChanged called directly by SelectableList when selecting date
    const immediateDateSelection = screen.getByText('Immediately');
    userEvent.click(immediateDateSelection);
    expect(onChangeStub).toHaveBeenCalledTimes(1);
    expect(onChangeStub).toHaveBeenCalledWith(
      PaymentDateId.immediately,
      MOCK_DATE,
    );
  });

  it('does not report onChange when selecting list item to open calendar', () => {
    render(<PaymentDateV2 {...testProps} />);
    expect(onChangeStub).not.toHaveBeenCalled();

    // handleSelctionChanged called directly by SelectableList when selecting a list item
    const immediateDateSelection = screen.getByText('Select another date'); // would prefer to get by ID, but have not found proper way to do it
    userEvent.click(immediateDateSelection);

    // handleSelectionChanged called with 'another' and returns before calling onChange
    expect(onChangeStub).not.toHaveBeenCalled();
  });

  it('addes new list item "Scheduled Date" after selecting a date', () => {
    render(<PaymentDateV2 {...testProps} />);
    const initialLiElements = screen.getAllByTestId('list-item');
    expect(initialLiElements.length).toEqual(2);

    // user click events to select the Sept 20th 2021
    userEvent.click(screen.getByText('Select another date'));
    userEvent.click(screen.getByText('20'));
    userEvent.click(screen.getByText('Select Date'));

    const finalLiElements = screen.getAllByTestId('list-item');
    expect(finalLiElements.length).toEqual(3);

    const scheduledDateListItem = finalLiElements[1];
    expect(scheduledDateListItem.textContent).toContain(
      'Monday, September 20, 2021',
    );
  });

  it('displays valdiation error when scheduling two payments on same date', () => {
    const SAME_DATE = '2021-09-16';
    const props = {
      ...testProps,
      ...{
        customPaymentDate: SAME_DATE,
        selected: PaymentDateId.scheduledDate,
        upcomingPayments: [
          {
            amount: 2025,
            date: SAME_DATE,
            description: 'this is a test',
            fundingAccount: null,
            id: 'test-id',
            reference: null,
            state: ActivityState.SCHEDULED,
            type: ActivityType.PAYMENT,
          } as UpcomingPaymentsQuery_account_upcomingPayments,
        ],
      },
    };

    render(<PaymentDateV2 {...props} />);
    expect(
      screen.getByText("You've already scheduled a payment for that date."),
    ).toBeTruthy();
  });

  it('displays valdiation warning when scheduling a payment past the statement close date', () => {
    const PAST_STATEMENT_DATE = '2021-09-26'; // this date has to be after props.paymentInfo.nextStatementCloseDate: MOCK_STATEMENT_DATE
    const props = {
      ...testProps,
      ...{
        amountType: PaymentType.ONE_TIME_FIXED,
        customPaymentDate: PAST_STATEMENT_DATE,
        selected: PaymentDateId.scheduledDate,
      },
    };
    render(<PaymentDateV2 {...props} />);
    expect(
      screen.getByText(
        'This scheduled date is past your due date, so you’ll still need to make your minimum payment to avoid additional fees or finance charges.',
      ),
    ).toBeTruthy();
  });

  it('does not give error when minimum payment scheduled past the due date Jira Ticket: BB-1519', () => {
    const DUE_DATE = '2021-09-15';
    const STATEMENT_CLOSE_DATE = '2021-09-18';
    const SCHEDULED_DATE = '2021-09-16';
    const props = {
      ...testProps,
      ...{
        amountType: PaymentType.ONE_TIME_MINIMUM,
        selected: PaymentDateId.scheduledDate,
        customPaymentDate: SCHEDULED_DATE,
        paymentInfo: {
          printDueDate: DUE_DATE,
          minimumDue: 2500,
          nextStatementCloseDate: STATEMENT_CLOSE_DATE,
        } as MakePaymentQuery_account_paymentInfo,
      },
    };

    const { asFragment } = render(<PaymentDateV2 {...props} />);
    expect(asFragment()).toMatchSnapshot();
  });
});
