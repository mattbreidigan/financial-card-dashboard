import ChangePhoneLayout from './ChangePhoneLayout';
import { useState } from 'react';
import Cvv from './Cvv';
import ChangePhoneSuccess from './ChangePhoneSuccess';
import ChangePhone from './ChangePhone/ChangePhone';
import { getChangePhoneEligibility } from 'queries/types/getChangePhoneEligibility';
import { GET_CHANGE_PHONE_ELIGIBILITY_QUERY } from 'queries/getChangePhoneEligibilityQuery';
import { LoadingPage } from '../General/Loading';
import { useHistory } from 'react-router-dom';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { useQuery } from '@apollo/client';
import { cvvVerification_account_cvvVerification } from './types/cvvVerification';
import { UpdatePhone_updatePhone } from './ChangePhone/types/UpdatePhone';

const ChangePhonePage = () => {
  const { loading, data, error } = useQuery<getChangePhoneEligibility>(
    GET_CHANGE_PHONE_ELIGIBILITY_QUERY,
  );

  const history = useHistory();
  const [page, setPage] = useState<
    undefined | 'CVV' | 'CHANGE_PHONE' | 'CHANGE_PHONE_SUCCESS'
  >('CVV');

  const [tokenizedCvv, setTokenizedCvv] =
    useState<cvvVerification_account_cvvVerification['tokenizedCvv']>(null);

  const [updatedPhoneNumber, setUpdatedPhoneNumber] =
    useState<UpdatePhone_updatePhone['phoneNumber']>(null);

  if (loading) return <LoadingPage />;
  const creditCards = data?.creditCards || [];
  const hasMoreThanOneCard = data && creditCards.length > 1;

  if (
    error ||
    hasMoreThanOneCard ||
    !data?.customer?.contactInfo.fraudRulesEligibility.eligible
  ) {
    history.replace('/');
    return null;
  }

  const renderPage = () => {
    switch (page) {
      case 'CHANGE_PHONE':
        return (
          <ChangePhone
            tokenizedCvv={tokenizedCvv}
            onSuccess={(phoneNumber) => {
              setUpdatedPhoneNumber(phoneNumber);
              setPage('CHANGE_PHONE_SUCCESS');
            }}
          />
        );
      case 'CHANGE_PHONE_SUCCESS':
        return <ChangePhoneSuccess updatedPhoneNumber={updatedPhoneNumber} />;
      case 'CVV':
      default:
        return (
          <Cvv
            accountId={creditCards[0].id}
            onSuccess={(validTokenizedCvv) => {
              setTokenizedCvv(validTokenizedCvv);
              setPage('CHANGE_PHONE');
            }}
          />
        );
    }
  };

  return (
    <ChangePhoneLayout>
      <div>{renderPage()}</div>
    </ChangePhoneLayout>
  );
};

const ChangePhonePageWithFeatureFlag = () => {
  const { showChangePhone } = useFlags();
  const history = useHistory();

  if (!showChangePhone) {
    history.replace('/');
    return null;
  }

  return <ChangePhonePage />;
};

export default ChangePhonePageWithFeatureFlag;
