import PhoneLink from 'components/General/PhoneLink';
import { activateCardPhone } from 'utils/contact';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';
import { SupportLink } from '../General/SupportLink';

export const ActivationDisabled = () => {
  const customerAndAccountIds = useCustomerAndAccountIdentifiers();
  return (
    <p className="lh-copy mb0">
      We can't activate your card this way right now. Call us at{' '}
      <PhoneLink
        phoneNumber={activateCardPhone}
        className="blue hover-indigo link"
        tracking={{
          name: 'Call Activation Support',
          properties: customerAndAccountIds,
        }}
      />{' '}
      to activate or <SupportLink>contact us</SupportLink> for more help.
    </p>
  );
};
