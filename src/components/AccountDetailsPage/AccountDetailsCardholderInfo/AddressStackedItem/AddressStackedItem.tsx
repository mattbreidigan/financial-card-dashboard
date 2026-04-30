import { titleCase } from '@missionlane/js-utils';
import { AccountSummaryCardholderInfoFragment_contactInfo_address } from '../../types/AccountSummaryCardholderInfoFragment';
import AddressChangeButton from './AddressChangeButton/AddressChangeButton';
import { useFlags } from 'launchdarkly-react-client-sdk';
import './AddressStackedItem.css';
import { B, P3 } from '@missionlane/compass-ui';

export interface AddressStackedItemProps {
  address: AccountSummaryCardholderInfoFragment_contactInfo_address | undefined;
}

function AddressStackedItem({ address }: AddressStackedItemProps) {
  const { showChangeAddress } = useFlags();
  if (!address) return null;
  const { street1, street2, city, state, postalCode } = address;
  return (
    <div className="flex flex-column">
      <P3 color="ink">
        <B>Address</B>
      </P3>

      <div className="flex justify-between items-baseline">
        <div className="address-text-container">
          <P3>
            {titleCase(street1)} {titleCase(street2)} {titleCase(city)}, {state}{' '}
            {postalCode}
          </P3>
        </div>
        {showChangeAddress && <AddressChangeButton />}
      </div>
    </div>
  );
}

export default AddressStackedItem;
