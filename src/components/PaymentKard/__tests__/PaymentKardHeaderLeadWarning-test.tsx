import { MemoryRouter } from 'react-router-dom';
import PaymentKardHeaderLeadWarning from '../PaymentKardHeader/PaymentKardHeaderLeadWarning';
import { render, screen } from '@testing-library/react';
import { recoveriesPhone, cardSupportPhone } from 'utils/contact';
import {
  PaymentKardHeaderLeadWarningFragment_paymentInfo,
  PaymentKardHeaderLeadWarningFragment_statuses,
} from '../PaymentKardHeader/types/PaymentKardHeaderLeadWarningFragment';

const MINIMUM_DUE = 25050;
const PAYMENT_INFO: PaymentKardHeaderLeadWarningFragment_paymentInfo = {
  __typename: 'PaymentInfo',
  minimumDue: MINIMUM_DUE,
};
const ACCOUNT_STATUSES: PaymentKardHeaderLeadWarningFragment_statuses = {
  __typename: 'AccountStatuses',
  isDelinquent: false,
  isChargedOff: false,
  isPaymentPlanEligible: false,
  isBankrupt: false,
};

describe('<PaymentKardHeaderLeadWarning />', () => {
  describe('renders correct charged off state', () => {
    it('renders recovery state if charged off and not payment plan eligible', () => {
      const { asFragment } = render(
        <MemoryRouter>
          <PaymentKardHeaderLeadWarning
            statuses={{
              ...ACCOUNT_STATUSES,
              isChargedOff: true,
            }}
            paymentInfo={PAYMENT_INFO}
          />
        </MemoryRouter>,
      );

      const recoveriesPhoneLink = screen.queryByRole('link', {
        name: recoveriesPhone,
      });
      expect(recoveriesPhoneLink).toBeInTheDocument();
      expect(asFragment()).toMatchSnapshot();
    });

    it('renders katabat if charged off and payment plan eligible', () => {
      render(
        <MemoryRouter>
          <PaymentKardHeaderLeadWarning
            statuses={{
              ...ACCOUNT_STATUSES,
              isChargedOff: true,
              isPaymentPlanEligible: true,
            }}
            paymentInfo={PAYMENT_INFO}
          />
        </MemoryRouter>,
      );

      const katabatCopy = screen.queryByText(
        'Manage your payment plan, or see what options we have to help you.',
      );
      expect(katabatCopy).toBeInTheDocument();
    });

    it('renders delinquent copy and support phone link if is delinquent', () => {
      render(
        <MemoryRouter>
          <PaymentKardHeaderLeadWarning
            statuses={{
              ...ACCOUNT_STATUSES,
              isDelinquent: true,
            }}
            paymentInfo={PAYMENT_INFO}
          />
        </MemoryRouter>,
      );

      const supportPhoneLink = screen.getByRole('link', {
        name: cardSupportPhone,
      });
      expect(supportPhoneLink).toBeInTheDocument();

      const delinquentCopy = screen.getByText(`Minimum payment due: $250.50`);
      expect(delinquentCopy).toBeInTheDocument();
    });
  });

  it('renders past due badge if not bankrupt', () => {
    render(
      <MemoryRouter>
        <PaymentKardHeaderLeadWarning
          statuses={ACCOUNT_STATUSES}
          paymentInfo={PAYMENT_INFO}
        />
      </MemoryRouter>,
    );

    const pastDueBadge = screen.getByText(/Past Due/);
    expect(pastDueBadge).toBeInTheDocument();
  });

  it('does not render past due badge if bankrupt', () => {
    render(
      <MemoryRouter>
        <PaymentKardHeaderLeadWarning
          statuses={{
            ...ACCOUNT_STATUSES,
            isBankrupt: true,
          }}
          paymentInfo={PAYMENT_INFO}
        />
      </MemoryRouter>,
    );

    const pastDueBadge = screen.queryByText(/Past Due/);
    expect(pastDueBadge).not.toBeInTheDocument();
  });
});
