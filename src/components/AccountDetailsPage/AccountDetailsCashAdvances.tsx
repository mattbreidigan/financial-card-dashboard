import { getAccountSummaryValue } from './AccountDetailsAccountSummary/AccountDetailsAccountSummary';
import FallbackUI from 'components/GenericFallbacks/SectionFallbackUI';
import AccountDetailsPanel from './AccountDetailsAccountSummary/AccountDetailsPanel';
import { BugsnagErrorBoundary } from '../General/Bugsnag';
import { gql } from '@apollo/client';
import {
  AccountSummaryCashAdvanceFragment_balanceInfo,
  AccountSummaryCashAdvanceFragment_pricingDetails,
} from './types/AccountSummaryCashAdvanceFragment';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { TrackService } from '../../services';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import EditLink from './EditLink/EditLink';
import { DescriptionList } from 'components/General/DescriptionList/DescriptionList';

export const ACCOUNT_SUMMARY_CASH_ADVANCE_FRAGMENT = gql`
  fragment AccountSummaryCashAdvanceFragment on Account {
    statuses {
      canModifyPin
    }
    balanceInfo {
      cashAdvanceAvailableCreditLimit
    }
    pricingDetails {
      cashAdvanceCreditLimit
      cashAdvanceFeeExempt
      cashAdvanceApr
    }
  }
`;

interface AccountSummaryCashAdvancesProps {
  canModifyPin: boolean;
  isBankrupt?: boolean;
  cashAdvanceAvailableCreditLimit?: AccountSummaryCashAdvanceFragment_balanceInfo['cashAdvanceAvailableCreditLimit'];
  cashAdvanceCreditLimit?: AccountSummaryCashAdvanceFragment_pricingDetails['cashAdvanceCreditLimit'];
  cashAdvanceApr?: AccountSummaryCashAdvanceFragment_pricingDetails['cashAdvanceApr'];
  cashAdvanceFeeExempt: boolean;
}

const AccountDetailsCashAdvances = ({
  canModifyPin,
  cashAdvanceAvailableCreditLimit,
  cashAdvanceCreditLimit,
  cashAdvanceApr,
  cashAdvanceFeeExempt,
}: AccountSummaryCashAdvancesProps) => {
  const { showModifyPin } = useFlags();
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  const showModifyPinLine = showModifyPin && canModifyPin;

  const handleEditPinClick = () => {
    TrackService.click('Account details: Change PIN', customerAndAccountIds);
  };

  return (
    <AccountDetailsPanel title="Cash advances">
      <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
        <DescriptionList>
          {showModifyPinLine && (
            <DescriptionList.Item
              label="Change PIN (for cash advances)"
              value={<EditLink to="modify-pin" onClick={handleEditPinClick} />}
            />
          )}
          <DescriptionList.Item
            label="Available cash advance"
            value={getAccountSummaryValue(cashAdvanceAvailableCreditLimit)}
          />
          <DescriptionList.Item
            label="Cash advance limit"
            value={getAccountSummaryValue(cashAdvanceCreditLimit)}
          />
          <DescriptionList.Item
            label="Cash advance APR"
            value={getAccountSummaryValue(cashAdvanceApr, 'percentage')}
          />
          {!cashAdvanceFeeExempt && (
            <DescriptionList.Item
              label="Cash advance fee"
              value="3% or $10 minimum"
            />
          )}
        </DescriptionList>
      </BugsnagErrorBoundary>
    </AccountDetailsPanel>
  );
};

export default AccountDetailsCashAdvances;
