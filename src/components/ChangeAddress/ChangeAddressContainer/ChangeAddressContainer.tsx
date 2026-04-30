import { useState } from 'react';
import ChangeAddressSuccessPage from '../ChangeAddressSuccessPage/ChangeAddressSuccessPage';
import ChangeAddressPage from '../ChangeAddressPage';
import { gql, useQuery } from '@apollo/client';
import { useHistory } from 'react-router-dom';
import Loading from 'components/General/Loading';
import { GetChangeAddressMfaQuery } from './types/GetChangeAddressMfaQuery';

export const GET_CHANGE_ADDRESS_MFA_QUERY = gql`
  query GetChangeAddressMfaQuery {
    customer {
      id
      contactInfo {
        addressChangeEligibility {
          isEligible
          mfaRequired
        }
      }
    }
  }
`;

const ChangeAddressContainer = () => {
  const history = useHistory();
  const { data, loading } = useQuery<GetChangeAddressMfaQuery>(
    GET_CHANGE_ADDRESS_MFA_QUERY,
    {
      // Need to request it everytime to handle post /verify redirect
      fetchPolicy: 'network-only',
    },
  );
  const [changeAddressPage, setChangeAddressPage] = useState<
    'CHANGE_ADDRESS_FORM' | 'CHANGE_ADDRESS_SUCCESS'
  >('CHANGE_ADDRESS_FORM');

  const handleSuccess = () => {
    setChangeAddressPage('CHANGE_ADDRESS_SUCCESS');
  };

  const renderPage = () => {
    switch (changeAddressPage) {
      case 'CHANGE_ADDRESS_SUCCESS':
        return <ChangeAddressSuccessPage />;
      case 'CHANGE_ADDRESS_FORM':
      default:
        return <ChangeAddressPage onSuccess={handleSuccess} />;
    }
  };

  if (loading) return <Loading />;

  const addressChangeEligibility =
    data?.customer?.contactInfo?.addressChangeEligibility;

  if (!addressChangeEligibility) {
    throw new Error(
      'ChangeAddressContainer: unable to get addressChangeEligibility data',
    );
  }

  const { mfaRequired, isEligible } = addressChangeEligibility;

  if (!isEligible) {
    history.replace('/');
    return null;
  }

  if (mfaRequired) {
    history.replace('/verify', { from: '/change-address' });
    return null;
  }

  return (
    <div className="center mw7 mb5">
      <div className="pa5 bg-white">{renderPage()}</div>
    </div>
  );
};

export default ChangeAddressContainer;
