import { render, screen } from '@testing-library/react';
import PaymentKardHeader from 'components/PaymentKard/PaymentKardHeader/PaymentKardHeader';

const MINIMUM_DUE = 25050;

jest.mock(
  'components/PaymentKard/PaymentKardHeader/PaymentKardHeaderLeadWarning',
  () => () => 'PaymentKardHeaderLeadWarning',
);
jest.mock(
  'components/PaymentKard/PaymentKardHeader/PaymentKardHeaderLeadNormal',
  () => () => 'PaymentKardHeaderLeadNormal',
);
jest.mock(
  'components/PaymentKard/PaymentKardHeader/ScheduledPaymentsModalLink',
  () => () => 'ScheduledPaymentsModalLink',
);

describe('<PaymentKardHeader />', () => {
  it('should render PaymentHeaderLeadWarning if in warning state', () => {
    render(
      <PaymentKardHeader
        pendingPaymentsCount={0}
        onShowScheduledPaymentsModal={() => {}}
        showScheduledPaymentsLink={false}
        isWarningState={true}
      />,
    );

    expect(screen.queryByText('PaymentKardHeaderLeadWarning')).toBeDefined();
  });
  it('should render PaymentHeaderLeadNormal if not in warning state', () => {
    render(
      <PaymentKardHeader
        pendingPaymentsCount={0}
        onShowScheduledPaymentsModal={() => {}}
        showScheduledPaymentsLink={false}
        isWarningState={false}
      />,
    );

    expect(screen.queryByText('PaymentKardHeaderLeadNormal')).toBeDefined();
  });
  it('should display the scheduled payments link if there are scheduled payments', () => {
    render(
      <PaymentKardHeader
        pendingPaymentsCount={2}
        onShowScheduledPaymentsModal={() => {}}
        showScheduledPaymentsLink={true}
        isWarningState={false}
      />,
    );

    expect(screen.queryByText('ScheduledPaymentsModalLink')).toBeDefined();
  });
});
