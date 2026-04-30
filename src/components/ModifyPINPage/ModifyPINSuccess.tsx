import { P2, Button, Icon, Link, H3 } from '@missionlane/compass-ui';
import { useNavigate } from 'react-router-dom-v5-compat';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { TrackService } from '../../services';

export const ModifyPINSuccess = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  const navigate = useNavigate();

  const handleMoreInfoLink = () => {
    const infoLinkUrl = `${process.env.REACT_APP_ZENDESK_URL}/hc/en-us/articles/360025445093-Can-I-use-my-credit-card-for-a-cash-advance-`;

    const win = window.open(infoLinkUrl, '_blank');
    win?.focus();
    TrackService.click(
      'Modify PIN Success Page: More Info Link',
      customerAndAccountIds,
    );
  };

  return (
    <>
      <div className="flex flex-column items-center flex-row-ns items-start-ns center bg-white w-100 mb5 pa4 pv5-l ph6-l">
        <div className="mr5-ns mb3 mb0-ns">
          <Icon name="checkCircleLight" color="green" size={118} />
        </div>
        <div className="flex flex-column">
          <div className="mt3 flex flex-column">
            <H3>Success!</H3>
            <P2>
              You can now use your new PIN for cash advances at ATMs, but keep
              in mind that these transactions can be costly.
            </P2>
            <P2>
              Check out <Link onPress={handleMoreInfoLink}>this article</Link>{' '}
              for more information.
            </P2>
          </div>

          <div className="mv5 w-50-l tc">
            <Button
              text="Done"
              onPress={() => {
                navigate('../details');
                TrackService.click(
                  'Modify PIN Success Page: Back to Account details Button',
                  customerAndAccountIds,
                );
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
