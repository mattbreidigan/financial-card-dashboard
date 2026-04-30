import EditLink from '../../../EditLink/EditLink';
import { useQuery } from '@apollo/client';
import { getChangePhoneEligibility } from 'queries/types/getChangePhoneEligibility';
import { GET_CHANGE_PHONE_ELIGIBILITY_QUERY } from 'queries/getChangePhoneEligibilityQuery';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { TrackService } from 'services';

const ChangePhoneEditButton = () => {
  const { data, error, loading } = useQuery<getChangePhoneEligibility>(
    GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
  );
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();

  if (loading || error || !data) return null;
  const { creditCards, customer } = data;
  if (
    creditCards.length > 1 ||
    !customer?.contactInfo.fraudRulesEligibility.eligible
  ) {
    return null;
  }
  return (
    <EditLink
      to={'/change-phone'}
      onClick={() => {
        TrackService.click('My Profile: Edit Phone', customerAndAccountIds);
      }}
    />
  );
};

export default ChangePhoneEditButton;
