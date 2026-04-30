import { gql } from '@apollo/client';
import {
  getAccountSummaryValue,
  Unavailable,
} from './AccountDetailsAccountSummary/AccountDetailsAccountSummary';
import FallbackUI from 'components/GenericFallbacks/SectionFallbackUI';
import AccountDetailsPanel from './AccountDetailsAccountSummary/AccountDetailsPanel';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import { AccountSummaryCardTermsFragment_pricingDetails } from './types/AccountSummaryCardTermsFragment';
import { DescriptionList } from 'components/General/DescriptionList/DescriptionList';

export const ACCOUNT_SUMMARY_CARD_TERMS_FRAGMENT = gql`
  fragment AccountSummaryCardTermsFragment on Account {
    pricingDetails {
      annualFee
      isRewardsCard
      purchaseApr
      rewardsRate
    }
  }
`;

interface Props {
  pricingDetails?: AccountSummaryCardTermsFragment_pricingDetails;
}

const AccountDetailsCardTerms = ({ pricingDetails }: Props) => {
  const { annualFee, isRewardsCard, purchaseApr, rewardsRate } =
    pricingDetails || {};

  return (
    <AccountDetailsPanel title="Card terms">
      <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
        <DescriptionList>
          <DescriptionList.Item
            label="Annual fee"
            value={getAccountSummaryValue(annualFee)}
          />
          <DescriptionList.Item
            label="Purchase APR"
            value={getAccountSummaryValue(purchaseApr, 'percentage')}
          />
          {isRewardsCard && (
            <DescriptionList.Item
              label="Cash back on all purchases"
              value={rewardsRate ? `${rewardsRate}%` : <Unavailable />}
            />
          )}
        </DescriptionList>
      </BugsnagErrorBoundary>
    </AccountDetailsPanel>
  );
};

export default AccountDetailsCardTerms;
