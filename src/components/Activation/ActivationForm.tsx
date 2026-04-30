import React, { ReactNode, useEffect, useState } from 'react';
import { gql, ApolloError, useMutation } from '@apollo/client';
import {
  Button,
  Label,
  Masonry as M,
  MasonryColumn as MC,
  IntegerInput,
} from '@missionlane/react-shared-ui-library';

import { CONTACT_US_LINK } from 'utils/constants';
import { TrackService } from 'services';
import { DobSelect } from 'components/Form/DobSelect';
import {
  ActivateCardMutation,
  ActivateCardMutationVariables,
} from './types/ActivateCardMutation';
import { REPLACEMENT_CARD_BANNER_QUERY } from 'components/Banners/AuthenticatedBanners/ReplacementCardBanner';
import SupportPhoneLink from 'components/General/SupportPhoneLink';
import { useCustomerAndAccountIdentifiers } from 'utils/hooks/useCustomerAndAccountIdentifiers';

interface ErrorsProps {
  last4OfCardErrors: string[];
  last4OfSSNErrors: string[];
  zipCodeErrors: string[];
  dobErrors: string[];
}

const defaultErrors: ErrorsProps = {
  last4OfCardErrors: [],
  last4OfSSNErrors: [],
  zipCodeErrors: [],
  dobErrors: [],
};

export const ACTIVATE_CARD_MUTATION = gql`
  mutation ActivateCardMutation(
    $accountId: String!
    $last4OfSSN: String!
    $last4OfCard: String!
    $dateOfBirth: String!
    $zipCode: String!
  ) {
    activateCard(
      accountId: $accountId
      last4OfSSN: $last4OfSSN
      last4OfCard: $last4OfCard
      dateOfBirth: $dateOfBirth
      zipCode: $zipCode
    ) {
      activationStatus
    }
  }
`;

const SupportLink = ({ children }: { children: ReactNode }) => (
  <a className="link blue hover-indigo" href={CONTACT_US_LINK}>
    {children}
  </a>
);

const ActivationErrorPanel = () => {
  return (
    <div className="db tl f6 ink bg-white bg-washed-red b--red red white pv3 ph3 br1 sans-serif">
      <ul className="list pa0 ma0">
        <li>
          We can&apos;t activate your card. To activate your card, please
          contact us <SupportLink>here</SupportLink>, or call us at{' '}
          <SupportPhoneLink className="blue hover-indigo link" /> Monday through
          Friday from 9am to 8pm ET.
        </li>
      </ul>
    </div>
  );
};

interface ActivationFormProps {
  nextStep: () => void;
}

const ActivationForm = ({ nextStep }: ActivationFormProps) => {
  const { accountId, customerId } = useCustomerAndAccountIdentifiers();

  const [submitDisabled, setSubmitDisabled] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>();
  const [form, setForm] = useState({
    last4OfCard: '',
    last4OfSSN: '',
    zipCode: '',
    dob: { month: '', day: '', year: '' },
  });
  const [errors, setErrors] = useState(defaultErrors);

  const [activateCard] = useMutation<
    ActivateCardMutation,
    ActivateCardMutationVariables
  >(ACTIVATE_CARD_MUTATION, {
    // ensure the Replacement Card Banner is no longer served after this flow.
    refetchQueries: [
      { query: REPLACEMENT_CARD_BANNER_QUERY, variables: { accountId } },
    ],
  });

  useEffect(() => {
    if (customerId) TrackService.page('Activation', { accountId, customerId });
  }, [customerId]);

  const onLast4Change = ({ target }: React.ChangeEvent<HTMLInputElement>) => {
    if (target.value.length > 4) return;

    setForm({
      ...form,
      [target.name]: target.value,
    });
  };

  const onPostalCodeChange = ({
    target,
  }: React.ChangeEvent<HTMLInputElement>) => {
    if (target.value.length > 5) return;
    setForm({
      ...form,
      zipCode: target.value,
    });
  };

  const onDobChange = ({ target }: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      dob: { ...form.dob, [target.name]: target.value },
    });
  };

  const isValidForm = () => {
    setErrors(defaultErrors);

    const { dob, last4OfCard, last4OfSSN, zipCode } = form;

    if (last4OfCard.length !== 4) {
      setErrors({
        ...errors,
        last4OfCardErrors: ['The last 4 digits of your card are required'],
      });
    }
    if (last4OfSSN.length !== 4) {
      setErrors({
        ...errors,
        last4OfSSNErrors: ['The last 4 digits of your SSN are required'],
      });
    }
    if (zipCode.length !== 5) {
      setErrors({ ...errors, zipCodeErrors: ['Your zip code is required'] });
    }

    if (!dob.month || !dob.day || !dob.year) {
      setErrors({
        ...errors,
        dobErrors: ['Your birth date is required'],
      });
    }
    return (
      !errors.last4OfCardErrors.length &&
      !errors.last4OfSSNErrors.length &&
      !errors.zipCodeErrors.length &&
      !errors.dobErrors.length
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // prevent form submission by default.
    TrackService.click('Activate Card', { accountId, customerId });

    if (!isValidForm()) return;

    setSubmitDisabled(true);

    const { dob, last4OfCard, last4OfSSN, zipCode } = form;

    const dateOfBirth = `${dob.year}-${dob.month}-${dob.day}`;

    try {
      const result = await activateCard({
        variables: {
          accountId: accountId || '',
          last4OfCard,
          last4OfSSN,
          zipCode,
          dateOfBirth,
        },
      });
      if (result.data?.activateCard.activationStatus !== 'APPROVED') {
        setSubmitDisabled(false);
        setSubmitError('DENIED');
      } else {
        // we were successful!
        nextStep();
      }
    } catch (err) {
      setSubmitDisabled(false);
      if (err instanceof ApolloError) {
        setSubmitError(err.message);
      } else {
        throw err;
      }
    }
  };

  return (
    <M>
      <MC>
        <form onSubmit={handleSubmit}>
          <ActivationFormRow>
            <ActivationInputLabel htmlFor="last4OfCard">
              Last 4 of your new card
            </ActivationInputLabel>
            <ActivationInputContainer>
              <IntegerInput
                name="last4OfCard"
                value={form.last4OfCard}
                onChange={onLast4Change}
                errors={errors.last4OfCardErrors}
              />
            </ActivationInputContainer>
          </ActivationFormRow>
          <ActivationFormRow>
            <ActivationInputLabel htmlFor="last4OfSSN">
              Last 4 of your social security number
            </ActivationInputLabel>
            <ActivationInputContainer>
              <IntegerInput
                name="last4OfSSN"
                value={form.last4OfSSN}
                onChange={onLast4Change}
                errors={errors.last4OfSSNErrors}
              />
            </ActivationInputContainer>
          </ActivationFormRow>
          <ActivationFormRow>
            <ActivationInputLabel htmlFor="zipCode">
              First 5 of your zip code
            </ActivationInputLabel>
            <ActivationInputContainer>
              <IntegerInput
                name="zipCode"
                value={form.zipCode}
                onChange={onPostalCodeChange}
                errors={errors.zipCodeErrors}
                placeholder="5 digits"
              />
            </ActivationInputContainer>
          </ActivationFormRow>
          <ActivationFormRow>
            <ActivationInputLabel htmlFor="dob">
              Your date of birth
            </ActivationInputLabel>
            <ActivationInputContainer className="mw6-l">
              <DobSelect
                errors={errors.dobErrors}
                month={form.dob.month}
                day={form.dob.day}
                year={form.dob.year}
                onInputChange={onDobChange}
              />
            </ActivationInputContainer>
          </ActivationFormRow>
          <ActivationFormRow>
            {submitError && <ActivationErrorPanel />}
            <Button disabled={submitDisabled}>Activate Card</Button>
          </ActivationFormRow>
        </form>
      </MC>
    </M>
  );
};

export default ActivationForm;

const ActivationFormRow: React.FC = ({ children }) => (
  <div className="mb3">{children}</div>
);

const ActivationInputLabel: React.FC<{ htmlFor: string }> = ({
  children,
  htmlFor,
}) => (
  <Label htmlFor={htmlFor} className="pb2">
    {children}
  </Label>
);

const ActivationInputContainer: React.FC<{ className?: string }> = ({
  children,
  className = 'w4-ns',
}) => <div className={className}>{children}</div>;
