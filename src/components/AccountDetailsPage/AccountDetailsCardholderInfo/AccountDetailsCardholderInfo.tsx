import FallbackUI from 'components/GenericFallbacks/SectionFallbackUI';
import AccountDetailsPanel from '../AccountDetailsAccountSummary/AccountDetailsPanel';
import { BugsnagErrorBoundary } from '../../General/Bugsnag';
import { StackedItem } from '../StackedItem/StackedItem';
import { AccountSummaryCardholderInfoFragment_contactInfo } from '../types/AccountSummaryCardholderInfoFragment';
import AddressStackedItem from './AddressStackedItem/AddressStackedItem';
import PhoneStackedItem from './PhoneStackedItem/PhoneStackedItem';

interface Props {
  contactInfo?: AccountSummaryCardholderInfoFragment_contactInfo;
}

const AccountDetailsCardholderInfo = ({ contactInfo }: Props) => {
  const { email, phoneNumber, address } = contactInfo || {};

  return (
    <AccountDetailsPanel title="Cardholder information">
      <BugsnagErrorBoundary FallbackComponent={FallbackUI}>
        <div>
          <StackedItem title="Email">{email}</StackedItem>
          <PhoneStackedItem phoneNumber={phoneNumber} />
          <AddressStackedItem address={address} />
        </div>
      </BugsnagErrorBoundary>
    </AccountDetailsPanel>
  );
};

export default AccountDetailsCardholderInfo;
