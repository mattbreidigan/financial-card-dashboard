import { H4 } from '@missionlane/compass-ui';
import AddressStackedItem from '../AccountDetailsPage/AccountDetailsCardholderInfo/AddressStackedItem/AddressStackedItem';
import { StackedItem } from '../AccountDetailsPage/StackedItem/StackedItem';
import HorizontalLine from './HorizontalLine';
import { GetMyProfileInfo_customer_contactInfo } from './types/GetMyProfileInfo';
import PhoneStackedItem from '../AccountDetailsPage/AccountDetailsCardholderInfo/PhoneStackedItem/PhoneStackedItem';

export interface CardholderInformationProps {
  email: GetMyProfileInfo_customer_contactInfo['email'] | undefined;
  phoneNumber: GetMyProfileInfo_customer_contactInfo['phoneNumber'] | undefined;
  address: GetMyProfileInfo_customer_contactInfo['address'] | undefined;
}

const CardholderInformation = ({
  email,
  phoneNumber,
  address,
}: CardholderInformationProps) => (
  <div className="p3">
    <H4>Cardholder information</H4>
    <StackedItem title="Email">{email}</StackedItem>
    <PhoneStackedItem phoneNumber={phoneNumber} />
    <AddressStackedItem address={address} />
    <HorizontalLine />
  </div>
);

export default CardholderInformation;
