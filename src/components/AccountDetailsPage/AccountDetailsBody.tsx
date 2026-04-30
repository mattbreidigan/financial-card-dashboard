import { gql } from '@apollo/client';

import Loading from 'components/General/Loading';
import { useAccountIdQuery } from 'utils/hooks/useAccountIdQuery';
import AccountDetailsAccountSummary, {
  ACCOUNT_SUMMARY_DETAILS_FRAGMENT,
} from './AccountDetailsAccountSummary/AccountDetailsAccountSummary';
import AccountDetailsCashAdvances, {
  ACCOUNT_SUMMARY_CASH_ADVANCE_FRAGMENT,
} from './AccountDetailsCashAdvances';
import AccountDetailsCardTerms, {
  ACCOUNT_SUMMARY_CARD_TERMS_FRAGMENT,
} from './AccountDetailsCardTerms';
import AccountDetailsCardholderInfo from './AccountDetailsCardholderInfo/AccountDetailsCardholderInfo';
import CagLink from './CagLink';
import { AccountDetailsPageQuery } from './types/AccountDetailsPageQuery';
import WarningProvider from './WarningProvider';
import { ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT } from './fragments';
import CagDisclosureMessage from './CagDisclosureMessage';
import { H3, Spacer } from '@missionlane/compass-ui';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { BugsnagErrorBoundary } from 'components/General/Bugsnag';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { ContentCard } from 'components/General/ContentCard';

const ACCOUNT_DETAILS_PAGE_QUERY = gql`
  query AccountDetailsPageQuery($accountId: String!) {
    customer {
      id
      contactInfo {
        firstName
        lastName
      }
      ...AccountSummaryCardholderInfoFragment
    }
    account(accountId: $accountId) {
      id
      statuses {
        hasAppFraud
      }
      ...AccountSummaryCardTermsFragment
      ...AccountSummaryDetailsFragment
      ...AccountSummaryCashAdvanceFragment
    }
    cagByAccountId(accountId: $accountId) {
      url
    }
  }
  ${ACCOUNT_SUMMARY_CARD_TERMS_FRAGMENT}
  ${ACCOUNT_SUMMARY_DETAILS_FRAGMENT}
  ${ACCOUNT_SUMMARY_CASH_ADVANCE_FRAGMENT}
  ${ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT}
`;

const AccountDetailsBody = () => {
  const { showMulticardExperience } = useFlags();
  const { data, loading } = useAccountIdQuery<AccountDetailsPageQuery>(
    ACCOUNT_DETAILS_PAGE_QUERY,
    {
      errorPolicy: 'all',
    },
  );
  const { balanceInfo, pricingDetails, paymentInfo, statuses } =
    data?.account || {};
  const { contactInfo } = data?.customer || {};
  const { canModifyPin } = statuses || {};
  const cagUrl = data?.cagByAccountId.url;

  if (loading) return <Loading />;

  return (
    <BugsnagErrorBoundary
      FallbackComponent={({ clearError }) => (
        <GenericFallbackFull onBackButtonPress={clearError} />
      )}
    >
      <ContentCard>
        <WarningProvider>
          {!showMulticardExperience && (
            <>
              <div className="pb3 mb3">
                <H3>Account details</H3>
              </div>
              <AccountDetailsCardholderInfo contactInfo={contactInfo} />
            </>
          )}
          <AccountDetailsAccountSummary
            balanceInfo={balanceInfo}
            paymentInfo={paymentInfo}
            pricingDetails={pricingDetails}
          />
          <SectionSeparator />
          <AccountDetailsCardTerms pricingDetails={pricingDetails} />
          <SectionSeparator />
          <AccountDetailsCashAdvances
            canModifyPin={canModifyPin !== false}
            cashAdvanceAvailableCreditLimit={
              balanceInfo?.cashAdvanceAvailableCreditLimit
            }
            cashAdvanceCreditLimit={pricingDetails?.cashAdvanceCreditLimit}
            cashAdvanceFeeExempt={pricingDetails?.cashAdvanceFeeExempt || false}
            cashAdvanceApr={pricingDetails?.cashAdvanceApr}
          />
          <SectionSeparator />
          <CagLink cagUrl={cagUrl} />
          <Spacer size="l" />
          <SectionSeparator />
          <CagDisclosureMessage />
        </WarningProvider>
      </ContentCard>
    </BugsnagErrorBoundary>
  );
};

export default AccountDetailsBody;

const SectionSeparator = () => <div className="bb b--ink-10 bw1 mb5" />;
