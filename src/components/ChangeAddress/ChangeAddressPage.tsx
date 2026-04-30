import AddressForm, {
  UpdateAddressFormValues,
} from './AddressForm/AddressForm';
import { useHistory } from 'react-router-dom';
import { onError } from '@apollo/client/link/error';
import { gql, useMutation } from '@apollo/client';
import { ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT } from 'components/AccountDetailsPage/fragments';
import { useEffect } from 'react';
import { TrackService } from 'services';
import { useForm, FormProvider } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

export const schema = yup.object({
  street1: yup
    .string()
    .required()
    .max(40, 'The max length for this field is 40 characters.'),
  city: yup.string().required(),
  state: yup.string().required(),
  postalCode: yup.string().required().max(5, 'Zip code must be 5 digits.'),
});

const UPDATE_ADDRESS_MUTATION = gql`
  mutation UpdateAddressMutation(
    $street1: String!
    $street2: String
    $city: String!
    $state: String!
    $postalCode: String!
  ) {
    updateAddress(
      street1: $street1
      street2: $street2
      city: $city
      state: $state
      postalCode: $postalCode
    ) {
      street1
      street2
      city
      state
      postalCode
    }
  }
`;
interface ChangeAddressPageProps {
  onSuccess: () => void;
}

const ChangeAddressPage = ({ onSuccess }: ChangeAddressPageProps) => {
  const methods = useForm<UpdateAddressFormValues>({
    resolver: yupResolver(schema),
    mode: 'all', // onChange and onBlur
  });
  const { handleSubmit, formState, getValues } = methods;
  const history = useHistory();
  useEffect(() => {
    TrackService.page('Change Address');
  }, []);
  const [updateAddress, { error }] = useMutation(UPDATE_ADDRESS_MUTATION, {
    update: (cache, { data }) => {
      cache.modify({
        fields: {
          customer: (cacheId) => {
            cache.writeFragment({
              data: data.updateAddress,
              id: cache.identify(cacheId),
              fragment: ACCOUNT_SUMMARY_CARDHOLDER_INFO_FRAGMENT,
            });
          },
        },
      });
    },
    // Call onSuccess when mutation successful
    onCompleted: () => {
      TrackService.track({ event: 'Update Address Successful' });
      onSuccess();
    },
    onError: (e) => {
      TrackService.track({
        event: 'Update Address Failed',
        properties: { error: e },
      });
    },
  });

  const onSubmit = handleSubmit(async () => {
    try {
      TrackService.track({ event: 'Update Address Submitted' });
      const { street1, street2, city, state, postalCode } = getValues();
      await updateAddress({
        variables: { street1, street2, city, state, postalCode },
      });
    } catch (e) {
      // onError(e.message);
    }
  });

  const handleCancel = () => {
    TrackService.click('Change Address Cancel');
    history.replace('/');
  };

  return (
    <>
      <h3>Change Mailing Address</h3>
      <div className="mt4">
        <FormProvider {...methods}>
          <AddressForm
            onCancel={handleCancel}
            onSubmit={onSubmit}
            error={error}
            formState={formState}
          />
        </FormProvider>
      </div>
    </>
  );
};

export default ChangeAddressPage;
