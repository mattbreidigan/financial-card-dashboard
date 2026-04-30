import { B, Button, H2, Icon, P2 } from '@missionlane/compass-ui';
import { Kard, KardBody } from '@missionlane/react-shared-ui-library';
import KardCopy from 'components/Kard/KardCopy';
import { useMediaQuery } from 'react-responsive';
import { useHistory } from 'react-router-dom';
import { TrackService } from 'services';
import { UpdatePhone_updatePhone } from './ChangePhone/types/UpdatePhone';
import { useEffect } from 'react';

interface ChangePhoneSuccessProps {
  updatedPhoneNumber: UpdatePhone_updatePhone['phoneNumber'];
}

const ChangePhoneSuccess = ({
  updatedPhoneNumber,
}: ChangePhoneSuccessProps) => {
  const history = useHistory();
  const isMobile = useMediaQuery({ query: '(max-width: 834px)' });
  useEffect(() => {
    TrackService.page('Change Phone Success');
  }, []);
  const content = (
    <div className="flex flex-auto flex-column flex-row-ns mv2">
      <div className="w-30-ns tc tl-ns mb4">
        <Icon name="checkCircleLight" color="green" size={118} />
      </div>
      <div>
        <div className="tc tl-ns ml2-ns">
          <H2>Success!</H2>
          <br />
          <div className="mt5-ns">
            <P2>
              We've updated your phone number for every card you have with us.
              We’ll send all future correspondence to{' '}
              <B color="ink">{updatedPhoneNumber} </B>.
            </P2>
          </div>
        </div>
        <div className="pt4-ns fl-ns center mt4 mt0-ns" style={{ width: 258 }}>
          <Button
            onPress={() => {
              TrackService.click('Change Phone Success: Done');
              history.replace('/');
            }}
            text="Done"
          />
        </div>
      </div>
    </div>
  );

  return isMobile ? (
    content
  ) : (
    <Kard id="change-phone-success-kard" className="">
      <div>
        <KardBody>
          <KardCopy>{content}</KardCopy>
        </KardBody>
      </div>
    </Kard>
  );
};

export default ChangePhoneSuccess;
