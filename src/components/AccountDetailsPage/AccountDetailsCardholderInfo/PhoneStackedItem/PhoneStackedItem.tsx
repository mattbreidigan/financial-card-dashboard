import { B, P3 } from '@missionlane/compass-ui';
import { AccountSummaryCardholderInfoFragment_contactInfo } from '../../types/AccountSummaryCardholderInfoFragment';
import { useFlags } from 'launchdarkly-react-client-sdk';
import ChangePhoneEditButton from './ChangePhoneEditButton/ChangePhoneEditButton';

interface PhoneStackedItemProps {
  phoneNumber:
    | AccountSummaryCardholderInfoFragment_contactInfo['phoneNumber']
    | undefined
    | null;
}

function PhoneStackedItem({ phoneNumber }: PhoneStackedItemProps) {
  const { showChangePhone } = useFlags();
  if (!phoneNumber) return null;
  return (
    <div className="flex flex-column">
      <P3 color="ink">
        <B>Phone number</B>
      </P3>

      <div className="flex justify-between items-baseline">
        <div className="address-text-container">
          <P3>{phoneNumber}</P3>
        </div>
        {showChangePhone && <ChangePhoneEditButton />}
      </div>
    </div>
  );
}

export default PhoneStackedItem;
