import { render } from '@testing-library/react';
import AccountDetailsPanel from '../AccountDetailsAccountSummary/AccountDetailsPanel';

describe('<AccountDetailsPanel />', () => {
  it('should have sane defaults', () => {
    const { container } = render(
      <AccountDetailsPanel title="foo bar" icon="&#x1F4B2;">
        lorem ipsem
      </AccountDetailsPanel>,
    );

    expect(container).toMatchSnapshot();
  });

  it('should work without an icon', () => {
    const { container } = render(
      <AccountDetailsPanel title="foo bar">lorem ipsem</AccountDetailsPanel>,
    );

    expect(container).toMatchSnapshot();
  });
});
