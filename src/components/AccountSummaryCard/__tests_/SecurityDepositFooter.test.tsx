import { SecurityDepositFooter } from '../SecurityDepositFooter';
import { render, screen } from '@testing-library/react';
import * as LD from 'launchdarkly-react-client-sdk';

const SECURITY_DEPOSIT = 30000;

describe('<SecurityDepositFooter />', () => {
  beforeEach(() => {
    jest
      .spyOn(LD, 'useFlags')
      .mockImplementation(() => ({ showSecuredCard: true }));
  });

  test('renders the current Security deposit amount', async () => {
    render(<SecurityDepositFooter securityDeposit={SECURITY_DEPOSIT} />);
    expect(screen.getByText('$300.00')).toBeInTheDocument();
  });

  test('renders the "Security deposit" label', async () => {
    render(<SecurityDepositFooter securityDeposit={SECURITY_DEPOSIT} />);
    expect(screen.getByText('Security deposit')).toBeInTheDocument();
  });

  test('does not render the footer if securityDeposit is undefined', async () => {
    render(<SecurityDepositFooter securityDeposit={undefined} />);
    expect(screen.queryByText('Security deposit')).not.toBeInTheDocument();
  });

  test('does render the footer if securityDeposit is 0', async () => {
    render(<SecurityDepositFooter securityDeposit={0} />);
    expect(screen.getByText('Security deposit')).toBeInTheDocument();
  });

  test('does not render the footer if showSecuredCard flag is OFF', () => {
    jest
      .spyOn(LD, 'useFlags')
      .mockImplementationOnce(() => ({ showSecuredCard: false }));
    render(<SecurityDepositFooter securityDeposit={SECURITY_DEPOSIT} />);
    expect(screen.queryByText('Security deposit')).not.toBeInTheDocument();
  });
});
