import { fireEvent, render, screen } from '@testing-library/react';
import PaymentKardFooter from '../PaymentKardFooter';

const trackingProperties = { testTrackProperties: 123 };
const onUpcomingPaymentsLinkClick = jest.fn();

jest.mock('components/PaymentKardV2/PaymentsOverviewLinkV2', () => () => (
  <div>PaymentsOverviewLinkV2</div>
));

jest.mock('components/PaymentKardV2/PaymentKardAutopayLinkV2', () => () => (
  <div>PaymentKardAutopayLinkV2</div>
));

jest.mock(
  'components/PaymentKard/PaymentKardHeader/ScheduledPaymentsModalLink',
  () => () => <div>ScheduledPaymentsModalLink</div>,
);

const mockHistoryPush = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: mockHistoryPush,
  }),
}));

describe('<PaymentKardFooterV2 />', () => {
  it('Should render PaymentKardFooter with autopay enabled and no pending payments', async () => {
    const { container } = render(
      <PaymentKardFooter
        trackingProperties={trackingProperties}
        disableAutopayLink={false}
        autopayOn
        isDebitEligible={false}
      />,
    );
    expect(screen.getByText('PaymentsOverviewLinkV2')).toBeInTheDocument();
    expect(screen.getByText('PaymentKardAutopayLinkV2')).toBeInTheDocument();

    const pendingPaymentLink = screen.queryByText('ScheduledPaymentsModalLink');
    expect(pendingPaymentLink).toBeNull();

    expect(container).toMatchSnapshot();
  });

  it('Should navigate to make ach payment when debit is disabled', async () => {
    render(
      <PaymentKardFooter
        trackingProperties={trackingProperties}
        disableAutopayLink
        autopayOn
        isDebitEligible={false}
      />,
    );

    const payButton = screen.getByText('Pay');
    await fireEvent.click(payButton);
    expect(mockHistoryPush).toHaveBeenCalledWith({
      pathname: 'payments/pay/make-ach-payment',
    });
  });

  it('Should navigate to make debit payment when debit is enabled', async () => {
    render(
      <PaymentKardFooter
        trackingProperties={trackingProperties}
        disableAutopayLink
        autopayOn
        isDebitEligible={true}
      />,
    );

    const payButton = screen.getByText('Pay');
    await fireEvent.click(payButton);
    expect(mockHistoryPush).toHaveBeenCalledWith({
      pathname: 'payments/pay',
    });
  });

  it('Should not show autopay link when disabled', async () => {
    const { container } = render(
      <PaymentKardFooter
        trackingProperties={trackingProperties}
        disableAutopayLink
        autopayOn
        isDebitEligible={false}
      />,
    );

    const autopayLink = screen.queryByText('PaymentKardAutopayLinkV2');
    expect(autopayLink).toBeNull();
    expect(container).toMatchSnapshot();
  });
});
