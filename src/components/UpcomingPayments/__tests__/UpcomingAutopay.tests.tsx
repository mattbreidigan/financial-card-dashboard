import { render } from '@testing-library/react';
import { PaymentType } from 'graphql/globalTypes';
import { BrowserRouter } from 'react-router-dom';
import { UpcomingAutopay, UpcomingAutopayProps } from '../UpcomingAutopay';

const autopay = {
  id: '125',
  amount: 2500,
  paymentType: PaymentType.MONTHLY_FIXED,
  nextPaymentDate: '2022-02-12',
  dayOfMonth: 25,
  fundingAccount: {
    id: 124,
    numberLast4: '3342',
    bankName: 'Bank of America',
  },
};

let statuses = {
  isPastDue: false,
  isPaymentPlanEligible: false,
  isBankrupt: false,
  isChargedOff: false,
};

describe('<UpcomingAutopay />', () => {
  beforeEach(() => {
    statuses = {
      isPastDue: false,
      isPaymentPlanEligible: false,
      isBankrupt: false,
      isChargedOff: false,
    };
  });
  it('matches snapshot for undefined autopay', () => {
    const props = {
      autopay: undefined,
      statuses,
    } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with payments', () => {
    const props = { autopay, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with isPaymentPlanEligible true', () => {
    statuses.isPaymentPlanEligible = true;
    const props = { autopay, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with isBankrupt true', () => {
    statuses.isBankrupt = true;
    const props = { autopay, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with isChargedOff true', () => {
    statuses.isChargedOff = true;
    const props = { autopay, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with isPastDue true without autopay', () => {
    statuses.isPastDue = true;
    const props = { autopay: undefined, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });

  it('matches snapshot with isPastDue true with autopay', () => {
    statuses.isPastDue = true;
    const props = { autopay, statuses } as UpcomingAutopayProps;
    renderAndMatchSnapshot(props);
  });
});

function renderAndMatchSnapshot(props: UpcomingAutopayProps) {
  const { container } = render(
    <BrowserRouter>
      <UpcomingAutopay {...props} />
    </BrowserRouter>,
  );
  expect(container).toMatchSnapshot();
}
