import { B, Button, H3, P1 } from '@missionlane/compass-ui';
import cableGuy from '../../assets/CableGuy.svg';

const ContactSupportErrorPage = () => {
  return (
    <div className="bg-white mw7 mv5 center pa4">
      <div className="flex justify-center items-center w-100 ph4 mv5 center">
        <img src={cableGuy} />
        <div>
          <div className="mb5">
            <H3>
              <B>It’s not you. It’s us.</B>
            </H3>
          </div>
          <div className="mb5">
            <P1>
              Sorry, we couldn’t load this info, but we’re working on a fix.
              Check back in a bit to try again or send us a message.
            </P1>
          </div>
          <Button
            onPress={() =>
              window.open(
                'https://support.missionlane.com/hc/en-us/requests/new',
              )
            }
            text="Send a message"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactSupportErrorPage;
