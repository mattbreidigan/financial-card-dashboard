import { FormState } from 'react-hook-form';
import ControlledSelectField from './ControlledSelectField';
import states from './states';
import * as yup from 'yup';
import { Notification } from '@missionlane/compass-ui';
import HookFormTextField from '../../Form/HookFormTextField/HookFormTextField';
import { ResponsiveButton } from 'components/Button';
import './AddressForm.css';
import ExternalLink from 'components/General/ExternalLink';
import PhoneLink from 'components/General/PhoneLink';
import { cardSupportPhone } from 'utils/contact';
import { TrackService } from 'services';
import { CONTACT_US_LINK } from 'utils/constants';

yup.setLocale({
  mixed: {
    required: 'This field cannot be blank.',
  },
});

export type UpdateAddressFormValues = {
  street1: string;
  street2: string;
  city: string;
  state: string;
  postalCode: string;
};

const InvalidDataError = () => (
  <div className="mt4">
    <Notification level="error" variant="inline">
      We couldn't validate the address you entered. To update your address,
      please contact us{' '}
      <ExternalLink to={CONTACT_US_LINK} className="inline-link">
        here
      </ExternalLink>{' '}
      or call us at{' '}
      <PhoneLink className="inline-link" phoneNumber={cardSupportPhone} />{' '}
      Monday through Friday from 9am to 8pm EST.
    </Notification>
  </div>
);

export interface AddressFormProps {
  error?: Error;
  onSubmit: () => void;
  onCancel: () => void;
  formState: Pick<
    FormState<UpdateAddressFormValues>,
    'errors' | 'isSubmitting' | 'isValid'
  >;
}

function AddressForm({
  onSubmit,
  onCancel,
  error,
  formState,
}: AddressFormProps) {
  const { errors: formErrors, isSubmitting, isValid } = formState;

  const handleButtonPress = () => {
    TrackService.click('Address Form Confirm');
    onSubmit();
  };
  return (
    <form>
      <HookFormTextField
        name="street1"
        label="Street Address"
        error={formErrors?.street1?.message}
        testID="street1"
        placeholder=""
      />
      <HookFormTextField
        name="street2"
        label="Apartment # / Suite"
        error={formErrors?.street2?.message}
        placeholder=""
      />
      <HookFormTextField
        name="city"
        label="City"
        error={formErrors?.city?.message}
        testID="city"
        placeholder=""
      />
      <ControlledSelectField
        name="state"
        label="State"
        options={states}
        error={formErrors?.state?.message}
        placeholder={'Select a state'}
        // TODO: need to add testID to compass-ui
        // testID="state"
      />
      <HookFormTextField
        name="postalCode"
        label="Zip Code"
        error={formErrors?.postalCode?.message}
        maxLength={5}
        testID="postalCode"
        placeholder=""
      />
      {error && <InvalidDataError />}

      <div className="button-container">
        <div className="submit-button-container">
          <ResponsiveButton
            onPress={handleButtonPress}
            variant="contained"
            loading={isSubmitting}
            disabled={!isValid}
            text="Confirm"
          />
        </div>

        <ResponsiveButton onPress={onCancel} variant="text" text="Cancel" />
      </div>
    </form>
  );
}

export default AddressForm;
