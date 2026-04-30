import { render } from '@testing-library/react';
import AccountDetailsAccountSummary from './AccountDetailsAccountSummary';
import {
  AccountSummaryDetailsFragment_balanceInfo,
  AccountSummaryDetailsFragment_paymentInfo,
  AccountSummaryDetailsFragment_pricingDetails,
} from '../types/AccountSummaryDetailsFragment';

jest.mock('./SecurityDeposit/SecurityDeposit', () => () => {
  return <div>Mocked Security Deposit</div>;
});

const balanceInfo = {
  availableCredit: 3000,
  currentBalance: 0,
  pendingBalance: 0,
  statementBalance: 2500,
} as AccountSummaryDetailsFragment_balanceInfo;

const paymentInfo = {
  lastStatementCloseDate: '09-22-2021',
  nextStatementCloseDate: '09-22-2021',
  lastPaymentDate: '09-22-2021',
  lastPaymentAmount: 500,
} as AccountSummaryDetailsFragment_paymentInfo;

const pricingDetails = {
  creditLimit: 300,
} as AccountSummaryDetailsFragment_pricingDetails;

describe('<AccountSummaryAccountSummary />', () => {
  it('should have sane defaults', () => {
    const { container } = render(
      <AccountDetailsAccountSummary
        balanceInfo={balanceInfo}
        paymentInfo={paymentInfo}
        pricingDetails={pricingDetails}
      />,
    );

    expect(container).toMatchSnapshot();
  });
});
