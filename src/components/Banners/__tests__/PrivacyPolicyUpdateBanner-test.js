import PrivacyPolicyUpdateBanner from '../PrivacyPolicyUpdateBanner';
import { render } from '@testing-library/react';

describe('<PrivacyPolicyUpdateBanner />', () => {
  it('renders', () => {
    const { asFragment } = render(<PrivacyPolicyUpdateBanner />);
    expect(asFragment()).toMatchSnapshot();
  });
});
