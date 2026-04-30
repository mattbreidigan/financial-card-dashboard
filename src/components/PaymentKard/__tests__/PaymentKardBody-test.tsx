import { MemoryRouter } from 'react-router-dom';
import PaymentKardBody from '../PaymentKardBody';
import { render, screen } from '@testing-library/react';

const defaultAccount = {
  currentBalance: 100,
  hasAppFraud: false,
  isChargedOff: false,
  paymentPlanUrl: '',
  isPaymentPlanEligible: false,
};

const chargedOffAccount = {
  ...defaultAccount,
  isChargedOff: true,
};

const paymentPlanAccount = {
  ...chargedOffAccount,
  paymentPlanUrl: 'https://katabat.com/',
  isPaymentPlanEligible: true,
};

describe('<PaymentLinkButton />', () => {
  it('should have sane defaults', () => {
    const { asFragment } = render(
      <PaymentKardBody {...defaultAccount} state={{}} />,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it('should have sane defaults with katabat', () => {
    const { asFragment } = render(
      <MemoryRouter>
        <PaymentKardBody {...paymentPlanAccount} state={{}} />
      </MemoryRouter>,
    );
    expect(asFragment()).toMatchSnapshot();
  });

  describe('renders the correct button', () => {
    it('renders make payment button when not charged off', () => {
      render(
        <MemoryRouter>
          <PaymentKardBody {...defaultAccount} state={{}} />
        </MemoryRouter>,
      );

      expect(
        screen.queryByRole('button', { name: 'Make Payment' }),
      ).toBeInTheDocument();
    });

    it('does not render make payment button when charged off', () => {
      render(
        <MemoryRouter>
          <PaymentKardBody {...chargedOffAccount} state={{}} />
        </MemoryRouter>,
      );

      expect(
        screen.queryByRole('button', { name: 'Make Payment' }),
      ).not.toBeInTheDocument();
    });

    it('renders katabat button when charged off and payment plan eligible', () => {
      Object.defineProperty(window, 'location', {
        value: {
          location: 'test',
        },
        writable: true,
      });

      render(
        <MemoryRouter>
          <PaymentKardBody {...paymentPlanAccount} state={{}} />
        </MemoryRouter>,
      );

      const paymentPlanButton = screen.queryByRole('button', {
        name: /Payment Plans/,
      });

      expect(paymentPlanButton).toBeInTheDocument();
      paymentPlanButton?.click();
      expect(window.location).toBe(paymentPlanAccount.paymentPlanUrl);
    });
  });
});
