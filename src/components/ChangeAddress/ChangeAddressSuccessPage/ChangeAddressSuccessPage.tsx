import { Icon, H2, P2 } from '@missionlane/compass-ui';
import { useQuery } from '@apollo/client';
import AddressDisplay from './AddressDisplay';
import { ResponsiveButton } from 'components/Button';
import './ChangeAddressSuccessPage.css';
import Loading from '../../General/Loading';
import GenericFallbackFull from 'components/GenericFallbacks/GenericFallbackFull';
import { useEffect } from 'react';
import { TrackService } from 'services';
import { useHistory } from 'react-router-dom';
import { useFlags } from 'launchdarkly-react-client-sdk';
import { getCustomerInfo } from 'queries/getCustomerInfoQuery';

const ChangeAddressSuccessPage = () => {
  const history = useHistory();
  const { showMulticardExperience } = useFlags();
  const returnTo = !showMulticardExperience
    ? { path: '/', buttonText: 'Return to Dashboard' }
    : { path: '/my-profile', buttonText: 'Return to My Profile' };

  const { data, error, loading } = useQuery(getCustomerInfo, {
    fetchPolicy: 'network-only',
  });

  function returnToAction() {
    history.push(returnTo.path);
  }

  useEffect(() => {
    TrackService.page('Change Address Success');
  }, []);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <GenericFallbackFull />;
  }

  const { firstName, lastName, address } = data.customer.contactInfo;

  return (
    <div className="container">
      <div className="mr6 mb4 icon-container">
        <Icon name="checkCircleLight" size={118} color="green" />
      </div>
      <div>
        <div className="mb4">
          <H2>Mailing Address Updated!</H2>
        </div>
        <div className="mb4">
          <P2>We'll send all future correspondence to:</P2>
        </div>
        <div className="mb4">
          <AddressDisplay name={`${firstName} ${lastName}`} address={address} />
        </div>
        <div className="mt5">
          <ResponsiveButton
            onPress={returnToAction}
            variant="contained"
            text={returnTo.buttonText}
          />
        </div>
      </div>
    </div>
  );
};

export default ChangeAddressSuccessPage;
