import AccountDetailsCardTerms from 'components/AccountDetailsPage/AccountDetailsCardTerms';
import { render } from '@testing-library/react';
import { AccountSummaryCardTermsFragment_pricingDetails } from '../types/AccountSummaryCardTermsFragment';

const pricingDetails = {
  annualFee: 2500,
  cashAdvanceApr: 5,
  isRewardsCard: false,
  purchaseApr: 5,
  rewardsRate: null,
} as AccountSummaryCardTermsFragment_pricingDetails;

describe('<AccountDetailsCardTerms />', () => {
  it('should have sane defaults', () => {
    const { container } = render(
      <AccountDetailsCardTerms pricingDetails={pricingDetails} />,
    );

    expect(container).toMatchSnapshot();
  });
});
