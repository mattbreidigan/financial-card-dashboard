import ExternalLink from 'components/General/ExternalLink';
import PhoneLink from 'components/General/PhoneLink';
import { cardSupportPhone } from 'utils/contact';
import LoginInfoSection from './LoginInfoSection';

export const ContactUsMessage = () => (
  <LoginInfoSection
    headerText="Need help?"
    message={
      <>
        Contact us at{' '}
        <PhoneLink className="inline-link" phoneNumber={cardSupportPhone} /> or{' '}
        <ExternalLink
          to="https://www.missionlane.com/contact-us?topic=help%2Botp"
          className="inline-link"
        >
          send us a message
        </ExternalLink>
        .
      </>
    }
  />
);
